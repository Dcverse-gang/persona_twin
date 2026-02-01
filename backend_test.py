#!/usr/bin/env python3

import requests
import sys
import json
from datetime import datetime
import uuid

class CloneOSAPITester:
    def __init__(self, base_url="https://persona-twins.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.token = None
        self.user_data = None
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def log_test(self, name, success, details=""):
        """Log test result"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
            print(f"✅ {name} - PASSED")
        else:
            print(f"❌ {name} - FAILED: {details}")
        
        self.test_results.append({
            "name": name,
            "success": success,
            "details": details
        })

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}" if endpoint else self.api_url
        test_headers = {'Content-Type': 'application/json'}
        
        if headers:
            test_headers.update(headers)
        
        if self.token and 'Authorization' not in test_headers:
            test_headers['Authorization'] = f'Bearer {self.token}'

        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=test_headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=test_headers, timeout=10)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=test_headers, timeout=10)
            elif method == 'DELETE':
                response = requests.delete(url, headers=test_headers, timeout=10)

            print(f"   Status: {response.status_code}")
            
            success = response.status_code == expected_status
            
            if success:
                self.log_test(name, True)
                try:
                    return True, response.json()
                except:
                    return True, response.text
            else:
                error_msg = f"Expected {expected_status}, got {response.status_code}"
                try:
                    error_detail = response.json()
                    error_msg += f" - {error_detail}"
                except:
                    error_msg += f" - {response.text[:200]}"
                
                self.log_test(name, False, error_msg)
                return False, {}

        except requests.exceptions.RequestException as e:
            error_msg = f"Request failed: {str(e)}"
            self.log_test(name, False, error_msg)
            return False, {}

    def test_root_endpoint(self):
        """Test API root endpoint"""
        return self.run_test("API Root", "GET", "", 200)

    def test_signup(self):
        """Test user signup"""
        # Generate unique test user
        timestamp = datetime.now().strftime('%H%M%S')
        test_user = {
            "name": f"Test User {timestamp}",
            "email": f"test_{timestamp}@example.com",
            "password": "TestPass123!"
        }
        
        success, response = self.run_test(
            "User Signup",
            "POST",
            "auth/signup",
            200,
            data=test_user
        )
        
        if success and 'token' in response:
            self.token = response['token']
            self.user_data = response['user']
            print(f"   Token received: {self.token[:20]}...")
            return True, test_user
        return False, {}

    def test_login(self, user_credentials):
        """Test user login"""
        login_data = {
            "email": user_credentials["email"],
            "password": user_credentials["password"]
        }
        
        success, response = self.run_test(
            "User Login",
            "POST",
            "auth/login",
            200,
            data=login_data
        )
        
        if success and 'token' in response:
            # Update token from login
            self.token = response['token']
            print(f"   Login token: {self.token[:20]}...")
            return True
        return False

    def test_get_me(self):
        """Test get current user endpoint"""
        if not self.token:
            self.log_test("Get Current User", False, "No token available")
            return False
            
        return self.run_test("Get Current User", "GET", "auth/me", 200)

    def test_waitlist_join(self):
        """Test joining waitlist"""
        timestamp = datetime.now().strftime('%H%M%S')
        waitlist_data = {
            "name": f"Waitlist User {timestamp}",
            "email": f"waitlist_{timestamp}@example.com",
            "company": "Test Company",
            "message": "Testing waitlist functionality"
        }
        
        return self.run_test(
            "Join Waitlist",
            "POST",
            "waitlist",
            200,
            data=waitlist_data
        )

    def test_waitlist_duplicate(self):
        """Test duplicate waitlist entry (should fail)"""
        timestamp = datetime.now().strftime('%H%M%S')
        waitlist_data = {
            "name": f"Duplicate User {timestamp}",
            "email": f"duplicate_{timestamp}@example.com"
        }
        
        # First submission should succeed
        success1, _ = self.run_test(
            "Join Waitlist (First)",
            "POST",
            "waitlist",
            200,
            data=waitlist_data
        )
        
        if success1:
            # Second submission should fail
            success2, _ = self.run_test(
                "Join Waitlist (Duplicate)",
                "POST",
                "waitlist",
                400,
                data=waitlist_data
            )
            return success2
        return False

    def test_get_waitlist(self):
        """Test getting waitlist entries"""
        return self.run_test("Get Waitlist", "GET", "waitlist", 200)

    def test_dashboard_stats(self):
        """Test dashboard stats endpoint"""
        if not self.token:
            self.log_test("Dashboard Stats", False, "No token available")
            return False
            
        return self.run_test("Dashboard Stats", "GET", "dashboard/stats", 200)

    def test_status_endpoints(self):
        """Test status check endpoints"""
        # Create status check
        status_data = {
            "client_name": f"test_client_{datetime.now().strftime('%H%M%S')}"
        }
        
        success1, _ = self.run_test(
            "Create Status Check",
            "POST",
            "status",
            200,
            data=status_data
        )
        
        # Get status checks
        success2, _ = self.run_test("Get Status Checks", "GET", "status", 200)
        
        return success1 and success2

    def test_invalid_endpoints(self):
        """Test invalid endpoints return proper errors"""
        success1, _ = self.run_test("Invalid Endpoint", "GET", "nonexistent", 404)
        
        # Test invalid auth
        success2, _ = self.run_test(
            "Invalid Auth Token", 
            "GET", 
            "auth/me", 
            401,
            headers={"Authorization": "Bearer invalid_token"}
        )
        
        return success1 and success2

    def run_all_tests(self):
        """Run comprehensive API test suite"""
        print("🚀 Starting CloneOS API Test Suite")
        print(f"   Base URL: {self.base_url}")
        print("=" * 60)

        # Test 1: Root endpoint
        self.test_root_endpoint()

        # Test 2: User signup
        signup_success, user_creds = self.test_signup()
        
        # Test 3: User login (if signup worked)
        if signup_success:
            self.test_login(user_creds)
        
        # Test 4: Get current user
        self.test_get_me()
        
        # Test 5: Waitlist functionality
        self.test_waitlist_join()
        self.test_waitlist_duplicate()
        self.test_get_waitlist()
        
        # Test 6: Dashboard stats
        self.test_dashboard_stats()
        
        # Test 7: Status endpoints
        self.test_status_endpoints()
        
        # Test 8: Error handling
        self.test_invalid_endpoints()

        # Print summary
        print("\n" + "=" * 60)
        print("📊 TEST SUMMARY")
        print(f"   Tests Run: {self.tests_run}")
        print(f"   Tests Passed: {self.tests_passed}")
        print(f"   Success Rate: {(self.tests_passed/self.tests_run*100):.1f}%")
        
        if self.tests_passed == self.tests_run:
            print("🎉 All tests passed!")
            return 0
        else:
            print("⚠️  Some tests failed!")
            print("\nFailed Tests:")
            for result in self.test_results:
                if not result["success"]:
                    print(f"   - {result['name']}: {result['details']}")
            return 1

def main():
    """Main test runner"""
    tester = CloneOSAPITester()
    return tester.run_all_tests()

if __name__ == "__main__":
    sys.exit(main())