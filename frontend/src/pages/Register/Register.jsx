import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import "./Register.css";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await api.post("/users/register", formData);
      console.log(response.data);

      alert("Registration Successful");
      navigate("/login");
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rg-root">
      <div className="rg-wrap">

        {/* Brand */}
        <div className="rg-brand">
          <div className="rg-brand-icon">🛡️</div>
          <span className="rg-brand-name">SafeWatch</span>
        </div>

        {/* Card */}
        <div className="rg-card">
          <h1 className="rg-title">Create Account</h1>
          <p className="rg-subtitle">Sign up to get started with SafeWatch</p>

          <form className="rg-form" onSubmit={handleSubmit}>
            <div className="rg-field">
              <label className="rg-label">Full Name</label>
              <div className="rg-input-wrap">
                <span className="rg-input-icon">👤</span>
                <input
                  className="rg-input"
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="rg-field">
              <label className="rg-label">Email</label>
              <div className="rg-input-wrap">
                <span className="rg-input-icon">✉️</span>
                <input
                  className="rg-input"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="rg-field">
              <label className="rg-label">Phone</label>
              <div className="rg-input-wrap">
                <span className="rg-input-icon">📱</span>
                <input
                  className="rg-input"
                  type="text"
                  name="phone"
                  placeholder="Enter your phone number"
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="rg-field">
              <label className="rg-label">Password</label>
              <div className="rg-input-wrap">
                <span className="rg-input-icon">🔒</span>
                <input
                  className="rg-input rg-input-password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Create a password"
                  onChange={handleChange}
                />
                <button
                  type="button"
                  className="rg-eye-btn"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "🙈" : "👁️"}
                </button>
              </div>
            </div>

            <button className="rg-btn" type="submit" disabled={loading}>
              {loading ? (
                <>
                  <span className="rg-btn-spinner" />
                  Creating account…
                </>
              ) : (
                "Register"
              )}
            </button>
          </form>
        </div>

        {/* Footer login link */}
        <p className="rg-footer-note">
          Already have an account?{" "}
          <button
            type="button"
            className="rg-footer-link"
            onClick={() => navigate("/login")}
          >
            Log in
          </button>
        </p>

      </div>
    </div>
  );
};

export default Register;