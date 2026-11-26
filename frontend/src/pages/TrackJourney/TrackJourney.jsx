import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../../api/axios";
import { socket } from "../../socket/socket";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "../../utils/leafletIcon";
import "./TrackJourney.css";

const TrackJourney = () => {
  const { trackingId } = useParams();

  const [journey, setJourney] = useState(null);
  const [location, setLocation] = useState(null);

  // Fetch journey details
  useEffect(() => {
    const fetchJourney = async () => {
      try {
        const res = await api.get(`/journey/track/${trackingId}`);
        setJourney(res.data.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchJourney();
  }, [trackingId]);

  // Listen for live location
  useEffect(() => {
    socket.emit("join-room", trackingId);

    socket.on("receive-location", (data) => {
      console.log("Live Location:", data);

      setLocation(data);

      // Update status if backend sends it
      if (data.status) {
        setJourney((prev) => ({
          ...prev,
          status: data.status,
        }));
      }
    });

     socket.on("journey-ended", async () => {

        const res = await api.get(`/journey/track/${trackingId}`);

        setJourney(res.data.data);

        setLocation(null);

});

    return () => {
      socket.off("receive-location");
      socket.off("journey-ended");
    };
  }, [trackingId]);

  if (!journey) {
    return (
      <div className="tj-loading-wrap">
        <div className="tj-loading-spinner" />
        <p className="tj-loading-text">
          Loading journey...
        </p>
      </div>
    );
  }

 return (
  <div className="tj-root">
    <div className="tj-inner">

      {/* Header */}
      <div className="tj-header">
        <p className="tj-eyebrow">Live Tracking</p>
        <h1 className="tj-title">Journey Tracking</h1>
      </div>

      {/* Journey Details */}
      <div className="tj-panel">
        <div className="tj-detail-grid">

          <div className="tj-detail">
            <span className="tj-detail-label">User</span>
            <span className="tj-detail-value">
              {journey.user?.name || "Unknown user"}
            </span>
          </div>

          <div className="tj-detail">
            <span className="tj-detail-label">Status</span>

            <span className="tj-status-pill">
              ● {journey.status}
            </span>
          </div>

          <div className="tj-detail tj-detail-full">
            <span className="tj-detail-label">
              Destination
            </span>

            <span className="tj-detail-value">
              {journey.destination}
            </span>
          </div>

        </div>
      </div>

      {/* Journey Completed */}
      {(journey.status || "").toLowerCase() === "completed" ? (

        <div className="tj-completed">

          <h2>✅ Journey Completed</h2>

          <p>
            User has safely reached the destination.
          </p>

        </div>

      ) : location ? (

        <div className="tj-live-panel">

          <div className="tj-live-strip">

            <span className="tj-live-dot" />

            <span className="tj-live-label">
              Live Location
            </span>

            <span className="tj-live-coords">
              {location.latitude.toFixed(5)},{" "}
              {location.longitude.toFixed(5)}
            </span>

          </div>

          <MapContainer
            center={[
              location.latitude,
              location.longitude,
            ]}
            zoom={16}
            className="tj-map"
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <Marker
              position={[
                location.latitude,
                location.longitude,
              ]}
            >
              <Popup>
                Live User Location
              </Popup>
            </Marker>

          </MapContainer>

        </div>

      ) : (

        <div className="tj-waiting">

          <div className="tj-waiting-spinner" />

          <p className="tj-waiting-text">
            Waiting for live location updates...
          </p>

        </div>

      )}

    </div>
  </div>

)};

export default TrackJourney;