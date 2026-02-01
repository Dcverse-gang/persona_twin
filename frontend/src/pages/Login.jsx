import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";
import axios from "axios";
import { toast } from "sonner";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;
const LOGO_URL = "https://customer-assets.emergentagent.com/job_2b8d7f47-55ae-4151-928e-91c66ed8b422/artifacts/vbb2gy51_WhatsApp%20Image%202026-02-01%20at%2022.53.20.jpeg";

export default function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post(`${API}/auth/login`, formData);
      
      // Store token
      localStorage.setItem("cloneos_token", response.data.token);
      localStorage.setItem("cloneos_user", JSON.stringify(response.data.user));
      
      toast.success("Welcome back!");
      navigate("/dashboard");
    } catch (error) {
      const message = error.response?.data?.detail || "Invalid credentials";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6" data-testid="login-page">
      <div className="w-full max-w-md">
        <Link 
          to="/" 
          className="flex items-center gap-2 text-gray-500 hover:text-black transition-colors mb-12"
          data-testid="back-to-home"
        >
          <ArrowLeft size={16} />
          <span className="font-mono text-sm uppercase tracking-wider">Back</span>
        </Link>

        <img src={LOGO_URL} alt="CloneOS" className="h-8 w-auto mb-8" />
        <h1 className="font-mono text-3xl md:text-4xl font-bold tracking-tight mb-4" data-testid="login-title">
          Welcome Back
        </h1>
        <p className="text-gray-600 mb-8">
          Sign in to access your dashboard.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="font-mono text-sm uppercase tracking-wider text-gray-500 block mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="retro-input"
              placeholder="john@example.com"
              data-testid="login-email-input"
            />
          </div>

          <div className="relative">
            <label className="font-mono text-sm uppercase tracking-wider text-gray-500 block mb-2">
              Password
            </label>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="retro-input pr-12"
              placeholder="Your password"
              data-testid="login-password-input"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-0 bottom-3 text-gray-400 hover:text-black"
              data-testid="toggle-password"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="retro-btn retro-btn-primary w-full glitch-hover disabled:opacity-50"
            data-testid="login-submit-btn"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="mt-8 text-center text-gray-500">
          Don't have an account?{" "}
          <Link to="/signup" className="text-black font-mono hover:underline" data-testid="signup-link">
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
}
