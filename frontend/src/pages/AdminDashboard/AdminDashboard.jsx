import { useEffect, useState } from "react";
import api from "../../api/axios";
import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

/* ── Stat Card ─────────────────────────────────────────────── */
const StatCard = ({ label, value, accent, description }) => (
  <div
    className="ad-stat-card"
    style={{ "--accent": accent }}
  >
    <span className="ad-stat-label">{label}</span>
    <span className="ad-stat-value">{value ?? 0}</span>
    <span className="ad-stat-desc">{description}</span>
  </div>
);

/* ── Action Button ──────────────────────────────────────────── */
const ActionButton = ({ icon, title, hint, accent, onClick }) => (
  <button
    className="ad-action-btn"
    style={{
      "--accent-border": accent + "60",
      "--accent-bg": accent + "18",
    }}
    onClick={onClick}
  >
    <span className="ad-action-icon">{icon}</span>
    <span className="ad-action-meta">
      <span className="ad-action-title">{title}</span>
      <span className="ad-action-hint">{hint}</span>
    </span>
  </button>
);

/* ── Heatmap Button ─────────────────────────────────────────── */
const HeatmapButton = ({ onClick }) => (
  <button className="ad-heatmap-btn" onClick={onClick}>
    Open Heatmap ↗
  </button>
);

/* ── Admin Dashboard ────────────────────────────────────────── */
const AdminDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await api.get("/admin/dashboard");
        setStats(res.data.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="ad-loading-wrap">
        <div className="ad-loading-spinner" />
        <p className="ad-loading-text">Loading dashboard…</p>
      </div>
    );
  }

  return (
    <div className="ad-root">
      {/* Top bar */}
      <header className="ad-topbar">
        <div className="ad-logo">
          🛡️ SafeWatch
        </div>
      </header>
      

      <main className="ad-main">

        {/* Page Header */}
        <div className="ad-page-header">
          
          <h1 className="ad-page-title">Admin Dashboard</h1>
          <p className="ad-page-subtitle">
            Real-time summary of platform activity and active alerts.
          </p>
        </div>

        {/* Stats */}
        <p className="ad-section-label">Platform Metrics</p>
        <div className="ad-stats-grid">
          <StatCard
            label="Total Users"
            value={stats?.totalUsers}
            accent="#3b82f6"
            description="Registered accounts"
          />
          <StatCard
            label="Total Incidents"
            value={stats?.totalIncidents}
            accent="#f59e0b"
            description="Reported across all zones"
          />
          <StatCard
            label="Total SOS Alerts"
            value={stats?.totalSOS}
            accent="#ef4444"
            description="Emergency distress signals"
          />
        </div>

        <hr className="ad-divider" />

        {/* Quick Actions */}
        <p className="ad-section-label">Quick Actions</p>
        <div className="ad-actions-grid">
          <ActionButton
            icon="👤"
            title="View Users"
            hint="Browse registered accounts"
            accent="#3b82f6"
            onClick={() => navigate("/admin/users")}
          />
          <ActionButton
            icon="⚠️"
            title="Manage Incidents"
            hint="Review & resolve incidents"
            accent="#f59e0b"
            onClick={() => navigate("/admin/incidents")}
          />
          <ActionButton
            icon="🚨"
            title="Manage SOS Alerts"
            hint="Respond to active emergencies"
            accent="#ef4444"
            onClick={() => navigate("/admin/sos")}
          />
        </div>

        <hr className="ad-divider" />

        {/* Heatmap */}
        <p className="ad-section-label">Geographic Analysis</p>
        <div className="ad-hotspot-card">
          <div className="ad-hotspot-left">
            <div className="ad-hotspot-icon">🗺️</div>
            <div>
              <p className="ad-hotspot-title">Incident Hotspots</p>
              <p className="ad-hotspot-desc">
                Visualize geographic clusters of reported incidents in real time.
              </p>
            </div>
          </div>
          <HeatmapButton onClick={() => navigate("/heatmap")} />
        </div>

      </main>
    </div>
  );
};

export default AdminDashboard;