import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import "./Login.css";

const Login = () => {
  const navigate = useNavigate();
  const { setUser } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await api.post("/users/login", { email, password });
      const loggedInUser = response.data.data.user;

      localStorage.setItem("user", JSON.stringify(loggedInUser));
      setUser(loggedInUser);

      if (loggedInUser.role === "Admin") {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="lg-root">
      <div className="lg-wrap">

        {/* Brand */}
        <div className="lg-brand">
          <div className="lg-brand-icon">🛡️</div>
          <span className="lg-brand-name">SafeWatch</span>
        </div>

        {/* Card */}
        <div className="lg-card">
          <h1 className="lg-title">Welcome Back</h1>
          <p className="lg-subtitle">Log in to continue to your account</p>

          <form className="lg-form" onSubmit={handleSubmit}>
            <div className="lg-field">
              <label className="lg-label">Email</label>
              <div className="lg-input-wrap">
                <span className="lg-input-icon">✉️</span>
                <input
                  className="lg-input"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="lg-field">
              <label className="lg-label">Password</label>
              <div className="lg-input-wrap">
                <span className="lg-input-icon">🔒</span>
                <input
                  className="lg-input lg-input-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="lg-eye-btn"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "🙈" : "👁️"}
                </button>
              </div>
            </div>

            <button className="lg-btn" type="submit" disabled={loading}>
              {loading ? (
                <>
                  <span className="lg-btn-spinner" />
                  Logging in…
                </>
              ) : (
                "Login"
              )}
            </button>
          </form>
        </div>

        {/* Footer Create Account  link */}
        <p className="rg-footer-note">
          Don't have an account?{" "}
          <button
            type="button"
            className="rg-footer-link"
            onClick={() => navigate("/register")}
          >
            Create Account
          </button>
        </p>

        <p className="lg-footer-note">
          Protected by SafeWatch · Your safety, our priority
        </p>

      </div>
    </div>
  );
};

export default Login;