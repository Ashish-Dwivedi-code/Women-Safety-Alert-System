import { useEffect, useState, useRef } from "react";
import api from "../../api/axios.js";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { socket } from "../../socket/socket";
import "./AdminSOS.css";

/* ── Status config ──────────────────────────────────────────── */
const STATUS_CONFIG = {
  active:   { color: "#ef4444", bg: "rgba(239,68,68,0.1)",   strip: "#ef4444" },
  resolved: { color: "#22c55e", bg: "rgba(34,197,94,0.1)",   strip: "#22c55e" },
};

const getStatusVars = (status) => {
  const cfg = STATUS_CONFIG[status] || { color: "#94a3b8", bg: "rgba(148,163,184,0.1)", strip: "#94a3b8" };
  return {
    badge: { "--badge-color": cfg.color, "--badge-bg": cfg.bg },
    strip: { "--strip-color": cfg.strip },
  };
};

/* ── Stat Card ──────────────────────────────────────────────── */
const StatCard = ({ label, value, accent }) => (
  <div className="as-stat-card" style={{ "--accent": accent }}>
    <span className="as-stat-label">{label}</span>
    <span className="as-stat-value">{value ?? 0}</span>
  </div>
);

/* ── Alert Card ─────────────────────────────────────────────── */
const AlertCard = ({ alert, onResolve }) => {
  const vars = getStatusVars(alert.status);

  return (
    <div className="as-card">
      <div className="as-card-strip" style={vars.strip} />

      <div className="as-card-body">
        {/* Top row */}
        <div className="as-card-top">
          <div className="as-card-user">
            <span className="as-card-name">{alert.user?.name}</span>
            <span className="as-card-email">{alert.user?.email}</span>
          </div>

          <div className="as-card-right">
            <span className="as-status-badge" style={vars.badge}>
              <span className={`as-status-dot${alert.status === "active" ? " active" : ""}`} />
              {alert.status}
            </span>
            <span className="as-card-time">
              {new Date(alert.createdAt).toLocaleString()}
            </span>
          </div>
        </div>

        {/* Map */}
        <MapContainer
          center={[alert.latitude, alert.longitude]}
          zoom={15}
          className="as-map"
        >
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          <Marker position={[alert.latitude, alert.longitude]}>
            <Popup>SOS Location</Popup>
          </Marker>
        </MapContainer>

        {/* Actions */}
        <div className="as-card-actions">
          <a
            className="as-btn-maps"
            href={`https://www.google.com/maps?q=${alert.latitude},${alert.longitude}`}
            target="_blank"
            rel="noreferrer"
          >
            📍 Open in Google Maps
          </a>

          {alert.status === "active" && (
            <button
              className="as-btn-resolve"
              onClick={() => onResolve(alert._id)}
            >
              ✓ Resolve
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

/* ── SOS Modal ──────────────────────────────────────────────── */
const SOSModal = ({ popupData, onClose }) => (
  <div className="as-modal-overlay">
    <div className="as-modal">
      <span className="as-modal-icon">🚨</span>
      <h2 className="as-modal-title">New SOS Alert</h2>
      <p className="as-modal-name">{popupData?.user?.name}</p>
      <p className="as-modal-body">
        Emergency assistance required.
        <br />
        {popupData?.user?.name || "A user"} needs help!
      </p>
      <button className="as-modal-ok" onClick={onClose}>
        OK, Acknowledge
      </button>
    </div>
  </div>
);

/* ── AdminSOS (page) ────────────────────────────────────────── */
const AdminSOS = () => {
  const [alerts, setAlerts] = useState([]);
  const [stats, setStats] = useState(null);
  const [showPopup, setShowPopup] = useState(false);
  const [popupData, setPopupData] = useState(null);
  const [loading, setLoading] = useState(true);

  const alertAudio = useRef(null);

  // Request notification permission
  useEffect(() => {
    if (Notification.permission !== "granted") {
      Notification.requestPermission();
    }
  }, []);

  // Fetch alerts
  const fetchAlerts = async () => {
    try {
      const res = await api.get("/admin/sos");
      setStats(res.data.data.stats);
      setAlerts(res.data.data.alerts);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAlerts();
  }, []);

  // Play alert sound
  const playAlert = () => {
    alertAudio.current = new Audio("/alert.mp3");
    alertAudio.current.play();
    setTimeout(() => {
      if (alertAudio.current) {
        alertAudio.current.pause();
        alertAudio.current.currentTime = 0;
      }
    }, 5000);
  };

  // Socket listener
  useEffect(() => {
    socket.on("new-sos-alert", (newAlert) => {
      console.log("New SOS:", newAlert);
      playAlert();

      if (Notification.permission === "granted") {
        new Notification("🚨 New SOS Alert", {
          body: `${newAlert.user?.name || "A User"} needs help!`,
        });
      }

      setPopupData(newAlert);
      setShowPopup(true);
      fetchAlerts();
    });

    return () => {
      socket.off("new-sos-alert");
      if (alertAudio.current) alertAudio.current.pause();
    };
  }, []);

  // Resolve SOS
  const resolveSOS = async (id) => {
    try {
      await api.patch(`/admin/sos/${id}`);

      await fetchAlerts();
      setAlerts((prev) =>
        prev.map((alert) =>
          alert._id === id ? { ...alert, status: "resolved" } : alert
        )
      );
    } catch (error) {
      console.log(error);
    }
  };

  // Close modal
  const handleModalClose = () => {
    if (alertAudio.current) {
      alertAudio.current.pause();
      alertAudio.current.currentTime = 0;
    }
    setShowPopup(false);
  };

  if (loading) {
    return (
      <div className="as-loading-wrap">
        <div className="as-loading-spinner" />
        <p className="as-loading-text">Loading SOS alerts…</p>
      </div>
    );
  }

  return (
    <div className="as-root">
      {/* SOS Modal */}
      {showPopup && (
        <SOSModal popupData={popupData} onClose={handleModalClose} />
      )}

      <div className="as-inner">
        {/* Page header */}
        <div className="as-page-header">
          <p className="as-eyebrow">Admin · Emergency</p>
          <h1 className="as-page-title">SOS Alerts</h1>
          <p className="as-page-subtitle">
            Monitor and respond to live emergency distress signals.
          </p>
        </div>

        {/* Stats */}
        <p className="as-section-label">Overview</p>
        <div className="as-stats-grid">
          <StatCard label="Total SOS" value={stats?.totalSOS} accent="#64748b" />
          <StatCard label="Active"    value={stats?.active}   accent="#ef4444" />
          <StatCard label="Resolved"  value={stats?.resolved} accent="#22c55e" />
        </div>

        <hr className="as-divider" />

        {/* Alert list */}
        <p className="as-section-label">All Alerts ({alerts.length})</p>

        {alerts.length === 0 ? (
          <div className="as-empty">
            <span className="as-empty-icon">🛡️</span>
            <p className="as-empty-text">No SOS alerts at this time.</p>
          </div>
        ) : (
          <div className="as-list">
            {alerts.map((alert) => (
              <AlertCard
                key={alert._id}
                alert={alert}
                onResolve={resolveSOS}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminSOS;