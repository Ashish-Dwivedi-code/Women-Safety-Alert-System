import { useState } from "react";
import api from "../../api/axios";
import "./NearbyPlaces.css";

/* ── Place Card ─────────────────────────────────────────────── */
const PlaceCard = ({ item, accent }) => (
  <div className="np-card" style={{ "--cat-color": accent }}>
    <div className="np-card-content">
      <span className="np-card-name">{item.name}</span>
      <span className="np-card-address">{item.address}</span>
    </div>
    <div className="np-card-distance">
      <span className="np-card-distance-value">{item.distanceKm} km</span>
      <span className="np-card-distance-label">away</span>
    </div>
  </div>
);

/* ── Results Section ────────────────────────────────────────── */
const ResultsSection = ({ title, icon, iconClass, items, accent }) => {
  if (items.length === 0) return null;

  return (
    <div className="np-section">
      <div className="np-section-header">
        <span className={`np-section-icon ${iconClass}`}>{icon}</span>
        <span className="np-section-title">{title}</span>
        <span className="np-section-count">{items.length} found</span>
      </div>
      <div className="np-list">
        {items.map((item) => (
          <PlaceCard
            key={`${item.latitude}-${item.longitude}`}
            item={item}
            accent={accent}
          />
        ))}
      </div>
    </div>
  );
};

/* ── NearbyPlaces (page) ────────────────────────────────────── */
const NearbyPlaces = () => {
  const [police, setPolice] = useState([]);
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const fetchPlaces = () => {
    setLoading(true);
    console.log("Button Clicked");

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        console.log("Location Success", position);

        try {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;

          const res = await api.get(
            `/nearby/locations?lat=${lat}&lng=${lng}`
          );

          console.log("Full Response:", res.data);

          setPolice(res.data.data.policeStations);
          setHospitals(res.data.data.hospitals);
          setSearched(true);
          setLoading(false);
        } catch (error) {
          console.log("ERROR:", error.response?.data || error.message);
          setLoading(false);
        }
      },
      (error) => {
        console.log("Location Error", error);
        setLoading(false);
      }
    );
  };

  const hasResults = police.length > 0 || hospitals.length > 0;

  return (
    <div className="np-root">
      <div className="np-inner">

        {/* Page header */}
        <div className="np-header">
          <p className="np-eyebrow">Safety · Locate</p>
          <h1 className="np-title">Nearby Places</h1>
          <p className="np-subtitle">
            Find the closest police stations and hospitals based on your
            current location.
          </p>
        </div>

        {/* Search panel */}
        <div className="np-search-panel">
          <div className="np-search-info">
            <span className="np-search-icon">📍</span>
            <div className="np-search-text">
              <span className="np-search-title">Use my current location</span>
              <span className="np-search-desc">
                We'll search nearby using GPS
              </span>
            </div>
          </div>

          <button
            className="np-btn-find"
            onClick={fetchPlaces}
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="np-btn-spinner" />
                Searching…
              </>
            ) : (
              "🔍 Find Nearby"
            )}
          </button>
        </div>

        {/* Loading state */}
        {loading && (
          <div className="np-loading-inline">
            <div className="np-loading-spinner-lg" />
            <p className="np-loading-text">Loading nearby places…</p>
          </div>
        )}

        {/* Idle state — before first search */}
        {!loading && !searched && (
          <div className="np-idle">
            <span className="np-idle-icon">🗺️</span>
            <p className="np-idle-text">
              Tap "Find Nearby" to discover police stations and hospitals
              close to you.
            </p>
          </div>
        )}

        {/* Empty state — searched but nothing found */}
        {!loading && searched && !hasResults && (
          <div className="np-idle">
            <span className="np-idle-icon">🔍</span>
            <p className="np-idle-text">
              No nearby police stations or hospitals were found.
            </p>
          </div>
        )}

        {/* Results */}
        {!loading && (
          <>
            <ResultsSection
              title="Police Stations"
              icon="🚓"
              iconClass="police"
              items={police}
              accent="#3b82f6"
            />
            <ResultsSection
              title="Hospitals"
              icon="🏥"
              iconClass="hospital"
              items={hospitals}
              accent="#ef4444"
            />
          </>
        )}

      </div>
    </div>
  );
};

export default NearbyPlaces;