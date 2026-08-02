import { useNavigate } from "react-router-dom";
import SOSButton from "../../components/SOSButton";
import TrustedContacts from "../../components/TrustedContacts.jsx";
import "./UserDashboard.css";

/* ── Avatar initials helper ─────────────────────────────────── */
const getInitials = (name = "") =>
  name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

/* ── Quick Action Button ────────────────────────────────────── */
const ActionButton = ({ icon, title, hint, accent, urgent, onClick }) => (
  <button
    className={`ud-action-btn${urgent ? " urgent" : ""}`}
    style={{
      "--accent-bg":     accent + "18",
      "--accent-border": accent + "60",
    }}
    onClick={onClick}
  >
    <span className="ud-action-icon">{icon}</span>
    <span className="ud-action-meta">
      <span className="ud-action-title">{title}</span>
      <span className="ud-action-hint">{hint}</span>
    </span>
  </button>
);

/* ── UserDashboard (page) ───────────────────────────────────── */
const UserDashboard = () => {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="ud-root">

      {/* Top bar */}
      <header className="ud-topbar">
        <div className="ud-logo">
          🛡️ SafeWatch
        </div>
      </header>

      <main className="ud-main">

        {/* Greeting */}
        <div className="ud-greeting">
          <div className="ud-avatar">{getInitials(user?.name)}</div>
          <div className="ud-greeting-text">
            <span className="ud-eyebrow">Dashboard</span>
            <h1 className="ud-welcome">Welcome, {user?.name}</h1>
          </div>
        </div>

        {/* SOS slot */}
        <div className="ud-sos-slot">
          <SOSButton />
        </div>

        {/* Trusted contacts slot */}
        <div className="ud-contacts-slot">
          <TrustedContacts />
        </div>

        {/* Quick actions */}
        <div>
          <p className="ud-section-label">Quick Actions</p>
          <div className="ud-actions-grid">
            <ActionButton
              icon="🚨"
              title="Report Incident"
              hint="Notify authorities now"
              accent="#dc2626"
              urgent
              onClick={() => navigate("/report-incident")}
            />
            <ActionButton
              icon="📍"
              title="Nearby Help"
              hint="Find police & hospitals"
              accent="#3b82f6"
              onClick={() => navigate("/nearby")}
            />
            <ActionButton
              icon="🧭"
              title="Journey Tracking"
              hint="Share your live location"
              accent="#6366f1"
              onClick={() => navigate("/journey")}
            />
            <ActionButton
              icon="👥"
              title="Trusted Contacts"
              hint="Manage your contacts"
              accent="#f59e0b"
              onClick={() => navigate("/manage-contacts")}
            />
            <ActionButton
              icon="👤"
              title="My Profile"
              hint="View account details"
              accent="#64748b"
              onClick={() => navigate("/profile")}
            />
          </div>
        </div>

      </main>
    </div>
  );
};

export default UserDashboard;