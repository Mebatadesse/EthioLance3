
import { useState } from "react";
import axios from "axios";
import {
  Eye,
  EyeOff,
  ShieldCheck,
  LockKeyhole,
  Mail,
} from "lucide-react";

import "./App.css";
import AdminDashboard from "./AdminDashboard";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

function App() {
  const [showPassword, setShowPassword] = useState(false);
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
    <main className="admin-login">
      <section className="login-brand">
        <div className="brand-content">
          <div className="brand-logo">
            <span className="logo-mark">E</span>
            <span>EthioLance</span>
          </div>

          <div className="brand-message">
            <span className="eyebrow">
              ADMINISTRATION PORTAL
            </span>

            <h1>
              Manage your platform with confidence.
            </h1>

            <p>
              A central place to oversee users, freelancers,
              clients, jobs, proposals, contracts, payments,
              disputes, and the growth of EthioLance.
            </p>
          </div>

          <div className="brand-footer">
            <ShieldCheck size={18} />
            <span>Administration workspace</span>
          </div>
        </div>
      </section>

      <section className="login-section">
        <div className="login-card">
          <div className="mobile-brand">
            <span className="logo-mark">E</span>
            <span>EthioLance</span>
          </div>

          <div className="login-icon">
            <LockKeyhole size={25} />
          </div>

          <span className="login-label">
            ADMIN ACCESS
          </span>

          <h2>Welcome back</h2>

          <p className="login-description">
            Sign in to access your EthioLance administration dashboard.
          </p>

          <form onSubmit={handleSubmit}>
            <label htmlFor="email">
              Email address
            </label>

            <div className="input-wrapper">
              <Mail size={19} />

              <input
                id="email"
                type="email"
                placeholder="Enter your administrator email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setMessage("");
                }}
                autoComplete="username"
                required
              />
            </div>

            <label htmlFor="password">
              Password
            </label>

            <div className="input-wrapper">
              <LockKeyhole size={19} />

              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setMessage("");
                }}
                autoComplete="current-password"
                required
              />

              <button
                className="password-toggle"
                type="button"
                onClick={() =>
                  setShowPassword((previous) => !previous)
                }
                aria-label={
                  showPassword ? "Hide password" : "Show password"
                }
              >
                {showPassword ? (
                  <EyeOff size={19} />
                ) : (
                  <Eye size={19} />
                )}
              </button>
            </div>

            <button
              className="login-button"
              type="submit"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign in to Admin"}
            </button>
          </form>

          {message && (
            <p className="login-message" role="alert">
              {message}
            </p>
          )}

          <p className="security-note">
            <ShieldCheck size={16} />
            EthioLance administrator sign-in
          </p>
        </div>

        <footer className="login-footer">
          © 2026 EthioLance. All rights reserved.
        </footer>
      </section>
    </main>
  );
}

export default App;
