import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { 
  LayoutDashboard, 
  Users, 
  DollarSign, 
  Eye, 
  Settings,
  LogOut,
  Plus,
  Bell,
  ChevronRight,
  Activity,
  TrendingUp
} from "lucide-react";
import axios from "axios";
import { toast } from "sonner";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;
const LOGO_URL = "https://customer-assets.emergentagent.com/job_2b8d7f47-55ae-4151-928e-91c66ed8b422/artifacts/vbb2gy51_WhatsApp%20Image%202026-02-01%20at%2022.53.20.jpeg";

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem("cloneos_token");
      const storedUser = localStorage.getItem("cloneos_user");

      if (!token || !storedUser) {
        navigate("/login");
        return;
      }

      try {
        // Verify token
        const response = await axios.get(`${API}/auth/me`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setUser(response.data);

        // Get dashboard stats
        const statsResponse = await axios.get(`${API}/dashboard/stats`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setStats(statsResponse.data);
      } catch (error) {
        localStorage.removeItem("cloneos_token");
        localStorage.removeItem("cloneos_user");
        navigate("/login");
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("cloneos_token");
    localStorage.removeItem("cloneos_user");
    toast.success("Logged out successfully");
    navigate("/");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" data-testid="dashboard-loading">
        <div className="font-mono text-lg">Loading...</div>
      </div>
    );
  }

  const statCards = [
    {
      icon: Users,
      label: "Total Clones",
      value: stats?.total_clones || 0,
      change: "+0%",
      positive: true
    },
    {
      icon: DollarSign,
      label: "Total Earnings",
      value: `$${(stats?.total_earnings || 0).toLocaleString()}`,
      change: "+0%",
      positive: true
    },
    {
      icon: Eye,
      label: "Total Views",
      value: (stats?.total_views || 0).toLocaleString(),
      change: "+0%",
      positive: true
    }
  ];

  const sidebarItems = [
    { icon: LayoutDashboard, label: "Dashboard", active: true },
    { icon: Users, label: "My Clones", active: false },
    { icon: DollarSign, label: "Earnings", active: false },
    { icon: Activity, label: "Analytics", active: false },
    { icon: Settings, label: "Settings", active: false }
  ];

  return (
    <div className="min-h-screen flex bg-[#FDFDFD]" data-testid="dashboard-page">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-gray-200" data-testid="dashboard-sidebar">
        <div className="p-6 border-b border-gray-100">
          <Link to="/">
            <img src={LOGO_URL} alt="CloneOS" className="h-6 w-auto" />
          </Link>
        </div>

        <nav className="flex-1 p-4">
          <ul className="space-y-1">
            {sidebarItems.map((item, index) => (
              <li key={index}>
                <button
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-sm font-mono text-sm transition-colors ${
                    item.active 
                      ? "bg-black text-white" 
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                  data-testid={`sidebar-${item.label.toLowerCase().replace(' ', '-')}`}
                >
                  <item.icon size={18} />
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-4 border-t border-gray-100">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-100 rounded-sm font-mono text-sm transition-colors"
            data-testid="logout-btn"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {/* Top Bar */}
        <header className="bg-white border-b border-gray-200 px-6 md:px-8 py-4" data-testid="dashboard-header">
          <div className="flex items-center justify-between">
            <div className="md:hidden">
              <img src={LOGO_URL} alt="CloneOS" className="h-6 w-auto" />
            </div>
            <h1 className="hidden md:block font-mono text-xl font-bold">Dashboard</h1>
            
            <div className="flex items-center gap-4">
              <button className="p-2 text-gray-500 hover:text-black transition-colors" data-testid="notifications-btn">
                <Bell size={20} />
              </button>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center font-mono text-sm">
                  {user?.name?.charAt(0)?.toUpperCase() || "U"}
                </div>
                <span className="hidden md:block font-mono text-sm">{user?.name}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-6 md:p-8">
          {/* Welcome Section */}
          <div className="mb-8" data-testid="welcome-section">
            <h2 className="font-mono text-2xl md:text-3xl font-bold mb-2">
              Welcome back, {user?.name?.split(' ')[0]}
            </h2>
            <p className="text-gray-600">Here's what's happening with your AI clones.</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8" data-testid="stats-grid">
            {statCards.map((stat, index) => (
              <div 
                key={index}
                className="stat-card bg-white p-6 border border-gray-200"
                data-testid={`stat-card-${index}`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="p-2 bg-gray-100">
                    <stat.icon size={20} />
                  </div>
                  <span className={`font-mono text-xs ${stat.positive ? 'text-green-600' : 'text-red-600'}`}>
                    {stat.change}
                  </span>
                </div>
                <p className="font-mono text-xs uppercase tracking-wider text-gray-500 mb-1">
                  {stat.label}
                </p>
                <p className="font-mono text-3xl font-bold">{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Quick Actions & Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Quick Actions */}
            <div className="bg-white border border-gray-200 p-6" data-testid="quick-actions">
              <h3 className="font-mono text-lg font-semibold mb-6">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full flex items-center justify-between p-4 bg-black text-white hover:bg-gray-900 transition-colors group" data-testid="create-clone-btn">
                  <div className="flex items-center gap-3">
                    <Plus size={18} />
                    <span className="font-mono text-sm">Create New Clone</span>
                  </div>
                  <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="w-full flex items-center justify-between p-4 border border-gray-200 hover:border-gray-400 transition-colors group" data-testid="view-analytics-btn">
                  <div className="flex items-center gap-3">
                    <TrendingUp size={18} />
                    <span className="font-mono text-sm">View Analytics</span>
                  </div>
                  <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white border border-gray-200 p-6" data-testid="recent-activity">
              <h3 className="font-mono text-lg font-semibold mb-6">Recent Activity</h3>
              <div className="space-y-4">
                {stats?.recent_activity?.map((activity, index) => (
                  <div key={index} className="activity-item pb-4">
                    <p className="font-mono text-sm font-medium">{activity.message}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                ))}
                {(!stats?.recent_activity || stats.recent_activity.length === 0) && (
                  <p className="text-gray-500 text-sm">No recent activity</p>
                )}
              </div>
            </div>
          </div>

          {/* Getting Started */}
          <div className="mt-8 bg-[#F4F4F0] p-6 md:p-8" data-testid="getting-started">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="font-mono text-xl font-semibold mb-2">Ready to create your first clone?</h3>
                <p className="text-gray-600">Upload your likeness data and start earning today.</p>
              </div>
              <button className="retro-btn retro-btn-primary whitespace-nowrap" data-testid="get-started-btn">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
