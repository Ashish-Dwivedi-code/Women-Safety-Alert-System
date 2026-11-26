import { useEffect, useState } from "react";
import api from "../../api/axios.js";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import HeatLayer from "../../components/HeatLayer";
import "./HeatMap.css";

/* ── Risk level legend config ───────────────────────────────── */
const LEGEND_ITEMS = [
  { dotClass: "red",    level: "Critical",  desc: "Most dangerous zone"  },
  { dotClass: "orange", level: "High Risk", desc: "Elevated danger"       },
  { dotClass: "yellow", level: "Medium",    desc: "Moderate risk area"    },
  { dotClass: "green",  level: "Low Risk",  desc: "Relatively safe"       },
  { dotClass: "blue",   level: "Minimal",   desc: "Very low risk"         },
];

/* ── Heatmap (page) ─────────────────────────────────────────── */
const Heatmap = () => {
  const [points, setPoints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log("Calling Heatmap API...");
        const res = await api.get("/admin/heatmap");
        setPoints(res.data.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    console.log("Heatmap Points:", points);
  }, [points]);

  console.log("HeatMap Component Rendered");
  console.log("Points State:", points);

  if (loading) {
    return (
      <div className="hm-loading-wrap">
        <div className="hm-loading-spinner" />
        <p className="hm-loading-text">Loading heatmap data…</p>
      </div>
    );
  }

  return (
    <div className="hm-root">

      {/* Page header */}
      <header className="hm-header">
        <div className="hm-header-left">
          <p className="hm-eyebrow">Admin · Analytics</p>
          <h1 className="hm-title">Incident Heatmap</h1>
        </div>
        <div className="hm-header-badge">
          <span className="hm-header-badge-dot" />
          {points.length} hotspot{points.length !== 1 ? "s" : ""} loaded
        </div>
      </header>

      {/* Map wrapper — position:relative so legend is anchored here */}
      <div className="hm-map-wrap">

        <MapContainer
          center={[23.1815, 79.9864]}
          zoom={11}
          className="hm-map"
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <HeatLayer points={points} />

          {points.map((point, index) => (
            <Marker
              key={index}
              position={[point.latitude, point.longitude]}
            >
              <Popup>
                <strong>Incidents:</strong> {point.count}
              </Popup>
            </Marker>
          ))}
        </MapContainer>

        {/* Legend — floats over map, anchored to hm-map-wrap */}
        <div className="hm-legend">
          <p className="hm-legend-title">Risk Levels</p>
          <ul className="hm-legend-list">
            {LEGEND_ITEMS.map((item) => (
              <li key={item.dotClass} className="hm-legend-item">
                <span className={`hm-legend-dot ${item.dotClass}`} />
                <span className="hm-legend-label">
                  <span className="hm-legend-level">{item.level}</span>
                  <span className="hm-legend-desc">{item.desc}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Point count badge — bottom left of map */}
        <div className="hm-points-badge">
          📍 <span className="hm-points-num">{points.length}</span> incident hotspots
        </div>

      </div>
    </div>
  );
};

export default Heatmap;