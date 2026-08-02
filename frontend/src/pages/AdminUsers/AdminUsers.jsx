import { useEffect, useState } from "react";
import api from "../../api/axios.js";
import "./AdminUsers.css";

/* ── Avatar initials helper ─────────────────────────────────── */
const getInitials = (name = "") =>
  name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

/* ── User Card ──────────────────────────────────────────────── */
const UserCard = ({ user }) => (
  <div className="au-card">
    {/* Blue accent strip */}
    <div className="au-card-strip" />

    <div className="au-card-body">
      {/* Header: avatar + name + joined */}
      <div className="au-card-header">
        <div className="au-avatar">{getInitials(user.name)}</div>
        <div>
          <p className="au-card-name">{user.name}</p>
          <p className="au-card-joined">
            Joined {new Date(user.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>

      {/* Contact info */}
      <div className="au-card-contact">
        <div className="au-contact-row">
          <span className="au-contact-icon">📧</span>
          {user.email}
        </div>
        <div className="au-contact-row">
          <span className="au-contact-icon">📱</span>
          {user.phone}
        </div>
      </div>

      {/* Stats: incidents + SOS */}
      <div className="au-card-stats">
        <div
          className="au-stat-pill"
          style={{
            "--pill-bg":     "rgba(220,38,38,0.06)",
            "--pill-border": "rgba(220,38,38,0.15)",
            "--pill-color":  "#dc2626",
          }}
        >
          <span className="au-stat-pill-icon">🚨</span>
          <span className="au-stat-pill-value">{user.incidentCount ?? 0}</span>
          <span className="au-stat-pill-label">Incidents</span>
        </div>

        <div
          className="au-stat-pill"
          style={{
            "--pill-bg":     "rgba(37,99,235,0.06)",
            "--pill-border": "rgba(37,99,235,0.15)",
            "--pill-color":  "#2563eb",
          }}
        >
          <span className="au-stat-pill-icon">🆘</span>
          <span className="au-stat-pill-value">{user.sosCount ?? 0}</span>
          <span className="au-stat-pill-label">SOS Alerts</span>
        </div>
      </div>
    </div>
  </div>
);

/* ── AdminUsers (page) ──────────────────────────────────────── */
const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      const res = await api.get("/admin/users");
      setUsers(res.data.data);
      console.log(res.data.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="au-loading-wrap">
        <div className="au-loading-spinner" />
        <p className="au-loading-text">Loading users…</p>
      </div>
    );
  }

  return (
    <div className="au-root">
      <div className="au-inner">

        {/* Page header */}
        <div className="au-page-header">
          <p className="au-eyebrow">Admin · Users</p>
          <h1 className="au-page-title">All Users</h1>
          <p className="au-page-subtitle">
            Browse and search registered  accounts.
          </p>
        </div>

        {/* Toolbar: search + count */}
        <div className="au-toolbar">
          <div className="au-search-wrap">
            <span className="au-search-icon">🔍</span>
            <input
              className="au-search"
              type="text"
              placeholder="Search by name…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <span className="au-count">
            Showing <span className="au-count-num">{filteredUsers.length}</span>
            {search ? ` of ${users.length}` : ""} users
          </span>
        </div>

        {/* User grid */}
        <div className="au-grid">
          {filteredUsers.length === 0 ? (
            <div className="au-empty">
              <span className="au-empty-icon">👤</span>
              <p className="au-empty-text">
                {search
                  ? `No users match "${search}"`
                  : "No users found."}
              </p>
            </div>
          ) : (
            filteredUsers.map((user) => (
              <UserCard key={user._id} user={user} />
            ))
          )}
        </div>

      </div>
    </div>
  );
};

export default AdminUsers;