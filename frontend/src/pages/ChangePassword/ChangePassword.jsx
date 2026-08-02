import { useState } from "react";
import api from "../../api/axios";
import { useNavigate } from "react-router-dom";
import "./ChangePassword.css";

/* ── Password Field with show/hide toggle ───────────────────── */
const PasswordField = ({ label, placeholder, value, onChange }) => {
  const [visible, setVisible] = useState(false);

  return (
    <div className="cp-field">
      <label className="cp-label">{label}</label>
      <div className="cp-input-wrap">
        <input
          className="cp-input"
          type={visible ? "text" : "password"}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
        />
        <button
          type="button"
          className="cp-eye-btn"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
        >
          {visible ? "🙈" : "👁️"}
        </button>
      </div>
    </div>
  );
};

/* ── ChangePassword (page) ──────────────────────────────────── */
const ChangePassword = () => {
  const navigate = useNavigate();

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const changePassword = async () => {
    if (!oldPassword || !newPassword || !confirmPassword) {
      alert("All fields are required");
      return;
    }

    if (newPassword !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      setLoading(true);
      await api.patch("/users/change-password", { oldPassword, newPassword });
      alert("Password Changed Successfully");
      navigate("/profile");
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="cp-root">
      <div className="cp-card">

        {/* Back button */}
        <button className="cp-back" onClick={() => navigate("/profile")}>
          ← Back to Profile
        </button>

        {/* Page header */}
        <div className="cp-header">
          <p className="cp-eyebrow">Account · Security</p>
          <h1 className="cp-title">Change Password</h1>
          <p className="cp-subtitle">
            Choose a strong password you haven't used before.
          </p>
        </div>

        {/* Form panel */}
        <div className="cp-panel">
          <PasswordField
            label="Current Password"
            placeholder="Enter your current password"
            value={oldPassword}
            onChange={(e) => setOldPassword(e.target.value)}
          />

          <hr className="cp-divider" />

          <PasswordField
            label="New Password"
            placeholder="Enter a new password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />

          <PasswordField
            label="Confirm New Password"
            placeholder="Re-enter your new password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          <button
            className="cp-btn"
            onClick={changePassword}
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="cp-btn-spinner" />
                Changing…
              </>
            ) : (
              "🔑 Change Password"
            )}
          </button>
        </div>

      </div>
    </div>
  );
};

export default ChangePassword;