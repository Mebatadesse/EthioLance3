
import { useState } from "react";

import {
  Eye,
  EyeOff,
  ShieldCheck,
  LockKeyhole,
  Mail,
  Users,
  BriefcaseBusiness,
  Wallet,
  ArrowRight,
  LoaderCircle,
  CheckCircle2,
} from "lucide-react";

function AdminLogin({ onLogin, loading, message }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    onLogin(email, password);
  };

  return (
    <main className="admin-login">
      <section className="login-brand">
        <div className="brand-content">
          <div className="brand-logo">
            <span className="logo-mark">E</span>
            <span>
              Ethio<span className="brand-gold">Lance</span>
            </span>
          </div>

          <div className="brand-message">
            <span className="brand-pill">
              <ShieldCheck size={15} />
              ADMINISTRATION PORTAL
            </span>

            <h1>
              Manage your platform.
              <span> Empower opportunities.</span>
            </h1>

            <p>
              Welcome to the EthioLance administration workspace.
              Manage freelancers, clients, jobs, contracts and
              financial activities from one central dashboard.
            </p>

            <div className="brand-highlights">
              <div>
                <Users size={19} />
                <span>Manage freelancers and clients</span>
              </div>

              <div>
                <BriefcaseBusiness size={19} />
                <span>Monitor jobs and contracts</span>
              </div>

              <div>
                <Wallet size={19} />
                <span>Oversee platform payments</span>
              </div>
            </div>
          </div>

          <div className="brand-footer">
            <ShieldCheck size={18} />
            <span>One platform. Complete administration.</span>
          </div>
        </div>
      </section>

      <section className="login-section">
        <div className="login-card">
          <div className="mobile-brand">
            <span className="logo-mark">E</span>
            <span>
              Ethio<span className="brand-gold">Lance</span>
            </span>
          </div>

          <div className="login-icon">
            <LockKeyhole size={25} />
          </div>

          <span className="login-label">
            ADMINISTRATOR ACCESS
          </span>

          <h2>Welcome back</h2>

          <p className="login-description">
            Sign in with your administrator account to access
            the EthioLance control center.
          </p>

          {message && (
            <div className="login-message" role="alert">
              <span>{message}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <label htmlFor="email">Email address</label>

            <div className="input-wrapper">
              <Mail size={19} />

              <input
                id="email"
                type="email"
                placeholder="admin@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="username"
                required
              />
            </div>

            <div className="field-label-row">
              <label htmlFor="password">Password</label>
              <span>Secure sign-in</span>
            </div>

            <div className="input-wrapper">
              <LockKeyhole size={19} />

              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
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
              {loading ? (
                <>
                  <LoaderCircle
                    className="loading-icon"
                    size={19}
                  />
                  Signing in...
                </>
              ) : (
                <>
                  Sign in to Admin
                  <ArrowRight size={19} />
                </>
              )}
            </button>
          </form>

          <div className="security-note">
            <CheckCircle2 size={17} />
            <span>Secure administrator authentication</span>
          </div>

          <div className="login-divider" />

          <p className="login-bottom-text">
            Authorized EthioLance administrators only.
          </p>
        </div>

        <footer className="login-footer">
          © 2026 EthioLance. All rights reserved.
        </footer>
      </section>
    </main>
  );
}

export default AdminLogin;
