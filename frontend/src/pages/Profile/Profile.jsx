import { useEffect, useState } from "react";
import api from "../../api/axios";
import { useNavigate } from "react-router-dom";
import "./Profile.css";

/* ── Avatar initials helper ─────────────────────────────────── */
const getInitials = (name = "") =>
  name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

/* ── Profile (page) ─────────────────────────────────────────── */
const Profile = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState({});
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchProfile = async () => {
    try {
      const res = await api.get("/users/current-user");
      setUser(res.data.data);
      setName(res.data.data.name);
      setEmail(res.data.data.email);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const updateProfile = async () => {
    try {
      await api.patch("/users/update-account", { name, email });
      alert("Profile Updated");
      fetchProfile();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteAccount = async () => {
    const confirmDelete = window.confirm(
      "Are you sure?\n\nYour account will be permanently deleted."
    );
    if (!confirmDelete) return;

    try {
      await api.delete("/users/delete-account");
      localStorage.removeItem("user");
      localStorage.removeItem("accessToken");
      alert("Account Deleted Successfully");
      navigate("/login");
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  const logout = async () => {
    try {
      await api.post("/users/logout");
      localStorage.removeItem("user");
      localStorage.removeItem("accessToken");
      navigate("/login");
    } catch (error) {
      console.log(error);
    }
  };

  if (loading) {
    return (
      <div className="pp-loading-wrap">
        <div className="pp-loading-spinner" />
        <p className="pp-loading-text">Loading your profile…</p>
      </div>
    );
  }

  return (
    <div className="pp-root">
      <div className="pp-card">

        {/* Header — avatar + name */}
        <div className="pp-header">
          <div className="pp-avatar">{getInitials(name)}</div>
          <div className="pp-header-text">
            <p className="pp-eyebrow">Account</p>
            <h1 className="pp-title">My Profile</h1>
          </div>
        </div>

        {/* Profile info panel */}
        <div className="pp-panel">
          <p className="pp-panel-title">Personal Info</p>
          <div className="pp-fields">
            <div className="pp-field">
              <label className="pp-field-label">Full Name</label>
              <input
                className="pp-field-input"
                type="text"
                value={name}
                readOnly
              />
            </div>
            <div className="pp-field">
              <label className="pp-field-label">Email Address</label>
              <input
                className="pp-field-input"
                type="email"
                value={email}
                readOnly
              />
            </div>
          </div>
        </div>

        {/* Action buttons panel */}
        <div className="pp-panel">
          <p className="pp-panel-title">Account Settings</p>
          <div className="pp-actions">
            <button
              className="pp-btn pp-btn-primary"
              onClick={() => navigate("/edit-profile")}
            >
              ✏️ Update Profile
            </button>
            <button
              className="pp-btn pp-btn-secondary"
              onClick={() => navigate("/change-password")}
            >
              🔑 Change Password
            </button>
            <button
              className="pp-btn pp-btn-ghost"
              onClick={logout}
            >
              🚪 Logout
            </button>
          </div>
        </div>

        {/* Danger zone panel */}
        <div className="pp-danger-panel">
          
          <p className="pp-danger-desc">
            Permanently deletes your account and all associated data.
            This action cannot be undone.
          </p>
          <button
            className="pp-btn pp-btn-danger"
            onClick={deleteAccount}
          >
            🗑️ Delete My Account
          </button>
        </div>

      </div>
    </div>
  );
};

export default Profile;