
import { useState } from "react";
import axios from "axios";
import {
  Eye,
  EyeOff,
  ShieldCheck,
  LockKeyhole,
  Mail,
  ArrowRight,
  Sun,
  Moon,
} from "lucide-react";

import "./App.css";
import AdminDashboard from "./AdminDashboard";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

function App() {
  const [showPassword, setShowPassword] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [admin, setAdmin] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");

    if (!email.trim() || !password) {
      setMessage("Please enter your email and password.");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        `${API_URL}/auth/login`,
        {
          email: email.trim(),
          password,
        }
      );

      const { success, token, user } = response.data;

      if (!success || !token || !user) {
        setMessage("Invalid login response from server.");
        return;
      }

      if (user.role !== "ADMIN") {
        setMessage(
          "Access denied. This account is not an administrator."
        );
        return;
      }

      localStorage.setItem("ethioLanceAdminToken", token);
      localStorage.setItem(
        "ethioLanceAdminUser",
        JSON.stringify(user)
      );

      setAdmin(user);
      setPassword("");
      setMessage("");
    } catch (error) {
      const status = error.response?.status;

      if (status === 401) {
        setMessage("Invalid email or password.");
      } else if (status === 403) {
        setMessage("Access denied.");
      } else {
        setMessage(
          error.response?.data?.message ||
          "Unable to connect to EthioLance server. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("ethioLanceAdminToken");
    localStorage.removeItem("ethioLanceAdminUser");

    setAdmin(null);
    setEmail("");
    setPassword("");
    setMessage("");
    setShowPassword(false);
  };

  if (admin) {
    return (
      <AdminDashboard
        admin={admin}
        onLogout={handleLogout}
      />
    );
  }

  return (
    <main className="login-modal-overlay">
      <section
        className={`login-modal-window ${darkMode ? "dark-mode" : ""}`}
      >
        <div className="login-background">
          <div className="gold-shape gold-shape-one" />
          <div className="gold-shape gold-shape-two" />
          <div className="gold-wave gold-wave-one" />
          <div className="gold-wave gold-wave-two" />
          <div className="dot-pattern dot-pattern-one" />
          <div className="dot-pattern dot-pattern-two" />
        </div>

        <div className="login-top-controls">
          <div className="theme-toggle">
            <button
              type="button"
              className={!darkMode ? "active" : ""}
              onClick={() => setDarkMode(false)}
              aria-label="Light mode"
            >
              <Sun />
            </button>

            <button
              type="button"
              className={darkMode ? "active" : ""}
              onClick={() => setDarkMode(true)}
              aria-label="Dark mode"
            >
              <Moon />
            </button>
          </div>
        </div>

        <div className="login-layout">
          <section className="login-brand-section">
            <div className="admin-brand-logo">
              <span className="admin-logo-mark">E</span>
              <span>
                Ethio<span className="admin-gold">Lance</span>
              </span>
            </div>

            <div className="brand-slogan">
              <span className="slogan-line" />
              <p>
                <span>CONNECT</span>
                <span>•</span>
                <span>CREATE</span>
                <span>•</span>
                <span>GROW</span>
              </p>
              <span className="slogan-line" />
            </div>

            <h1 className="admin-brand-heading">
              Administration
              <span>Portal</span>
            </h1>

            <p className="brand-description">
              Manage your platform with confidence.
              Oversee users, freelancers, clients, jobs,
              contracts, payments, and the growth of EthioLance.
            </p>

            <div className="admin-security">
              <ShieldCheck size={19} />
              <span>Secure administration workspace</span>
            </div>
          </section>

          <section className="login-form-section">
            <div className="login-card">
              <div className="login-card-heading">
                <div className="admin-login-icon">
                  <LockKeyhole size={23} />
                </div>

                <span className="admin-access-label">
                  ADMINISTRATOR ACCESS
                </span>

                <h2>Welcome back</h2>

                <p>
                  Sign in to access your EthioLance admin dashboard.
                </p>
              </div>

              <form
                className="login-form"
                onSubmit={handleSubmit}
              >
                <label htmlFor="admin-email">
                  Email address
                </label>

                <div className="login-input-group">
                  <Mail size={19} />

                  <input
                    id="admin-email"
                    type="email"
                    placeholder="Enter your administrator email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      setMessage("");
                    }}
                    autoComplete="username"
                    required
                    disabled={loading}
                  />
                </div>

                <label htmlFor="admin-password">
                  Password
                </label>

                <div className="login-input-group">
                  <LockKeyhole size={19} />

                  <input
                    id="admin-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(event) => {
                      setPassword(event.target.value);
                      setMessage("");
                    }}
                    autoComplete="current-password"
                    required
                    disabled={loading}
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() =>
                      setShowPassword((previous) => !previous)
                    }
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    disabled={loading}
                  >
                    {showPassword ? (
                      <EyeOff size={20} />
                    ) : (
                      <Eye size={20} />
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  className="admin-forgot-password"
                  onClick={() =>
                    setMessage(
                      "Please contact the system administrator for password recovery."
                    )
                  }
                  disabled={loading}
                >
                  Forgot password?
                </button>

                <button
                  type="submit"
                  className="login-submit"
                  disabled={loading}
                >
                  {loading ? "Signing in..." : "Sign In"}

                  {!loading && <ArrowRight size={21} />}
                </button>

                {message && (
                  <p
                    className="login-message"
                    role="alert"
                    aria-live="polite"
                  >
                    {message}
                  </p>
                )}
              </form>

              <div className="admin-login-footer">
                <ShieldCheck size={15} />
                <span>EthioLance administrator sign-in</span>
              </div>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}

export default App;
