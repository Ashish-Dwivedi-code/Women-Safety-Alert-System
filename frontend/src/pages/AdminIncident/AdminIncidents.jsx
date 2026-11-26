import { useEffect, useState } from "react";
import api from "../../api/axios.js";
import "./AdminIncident.css";

/* ── Status config — accent colors & labels ─────────────────── */
const STATUS_CONFIG = {
  Pending:      { color: "#f59e0b", bg: "rgba(245,158,11,0.12)"  },
  "Under Review": { color: "#3b82f6", bg: "rgba(59,130,246,0.12)" },
  Resolved:     { color: "#22c55e", bg: "rgba(34,197,94,0.12)"   },
};

const getStatusVars = (status) => {
  const cfg = STATUS_CONFIG[status] || { color: "#475569", bg: "rgba(71,85,105,0.12)" };
  return {
    "--status-color": cfg.color,
    "--status-bg":    cfg.bg,
  };
};

/* ── Stat Card ──────────────────────────────────────────────── */
const StatCard = ({ label, value, accent }) => (
  <div className="ai-stat-card" style={{ "--accent": accent }}>
    <span className="ai-stat-label">{label}</span>
    <span className="ai-stat-value">{value ?? 0}</span>
  </div>
);

/* ── Incident Card ──────────────────────────────────────────── */
const IncidentCard = ({ incident, onStatusChange }) => {
  const statusVars = getStatusVars(incident.status);

  return (
    <div className="ai-card">
      {/* Colored top strip by status */}
      <div className="ai-card-strip" style={statusVars} />

      <div className="ai-card-body">
        {/* Left: text content */}
        <div className="ai-card-content">
          <div className="ai-card-header">
            <h3 className="ai-card-category">{incident.category}</h3>
            <span className="ai-status-badge" style={statusVars}>
              {incident.status}
            </span>
          </div>

          <p className="ai-card-description">Description : {incident.description}</p>

          <div className="ai-card-meta">

    <div className="ai-meta-item">
        <span className="ai-meta-icon">👤</span>
        <span className="ai-meta-value">
            {incident.user?.name || "Unknown user"}
        </span>
    </div>

    <div className="ai-meta-item">
        <span className="ai-meta-icon">✉️</span>
        <span className="ai-meta-value">
            {incident.user?.email || "No email"}
        </span>
    </div>

</div>

<div className="ai-date">
    <span className="ai-meta-icon">📅</span>

    <span className="ai-meta-value">
        {new Date(incident.createdAt).toLocaleString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        })}
    </span>
</div>

        </div>

        {/* Right: image + status select */}
        <div className="ai-card-aside">
          {incident.image && (
            <img
              className="ai-card-image"
              src={incident.image}
              alt="Incident photo"
            />
          )}

          <div className="ai-select-wrap">
            <span className="ai-select-label">Update status</span>
            <select
              className="ai-select"
              value={incident.status}
              onChange={(e) => onStatusChange(incident._id, e.target.value)}
            >
              <option>Pending</option>
              <option>Under Review</option>
              <option>Resolved</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ── AdminIncidents (page) ──────────────────────────────────── */
const AdminIncidents = () => {
  const [incidents, setIncidents] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchIncidents = async () => {
    try {
      const res = await api.get("/admin/incidents");
      setStats(res.data.data.stats);
      setIncidents(res.data.data.incidents);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIncidents();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.patch(`/admin/incidents/${id}`, { status });

      // Optimistic update
      setIncidents((prev) =>
        prev.map((incident) =>
          incident._id === id ? { ...incident, status } : incident
        )
      );

      // Sync stats
      fetchIncidents();
    } catch (error) {
      console.log(error);
    }
  };

  if (loading) {
    return (
      <div className="ai-loading-wrap">
        <div className="ai-loading-spinner" />
        <p className="ai-loading-text">Loading incidents…</p>
      </div>
    );
  }

  return (
    <div className="ai-root">
      <div className="ai-inner">

        {/* Page header */}
        <div className="ai-page-header">
          <p className="ai-eyebrow">Admin · Incidents</p>
          <h1 className="ai-page-title">Incident Management</h1>
          <p className="ai-page-subtitle">
            Review, triage, and update the status of all reported incidents.
          </p>
        </div>

        {/* Stats */}
        <p className="ai-section-label">Overview</p>
        <div className="ai-stats-grid">
          <StatCard label="Total"        value={stats?.totalIncidents} accent="#e05c1f" />
          <StatCard label="Pending"      value={stats?.pending}        accent="#f59e0b" />
          <StatCard label="Under Review" value={stats?.underReview}    accent="#3b82f6" />
          <StatCard label="Resolved"     value={stats?.resolved}       accent="#22c55e" />
        </div>

        <hr className="ai-divider" />

        {/* Incident list */}
        <p className="ai-section-label">
          All Incidents ({incidents.length})
        </p>

        {incidents.length === 0 ? (
          <div className="ai-empty">
            <span className="ai-empty-icon">📋</span>
            <p className="ai-empty-text">No incidents reported yet.</p>
          </div>
        ) : (
          <div className="ai-list">
            {incidents.map((incident) => (
              <IncidentCard
                key={incident._id}
                incident={incident}
                onStatusChange={updateStatus}
              />
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default AdminIncidents;