import { useState, useEffect } from "react";
import api from "../../api/axios";
import { socket } from "../../socket/socket.js";
import "./JourneyTracking.css";

const JourneyTracking = () => {
  const [destination, setDestination] = useState("");
  const [journey, setJourney] = useState(null);
  const [starting, setStarting] = useState(false);
  const [ending, setEnding] = useState(false);
  const [copied, setCopied] = useState(false);

  const startJourney = async () => {
    try {
      setStarting(true);
      const res = await api.post("/journey/start", { destination });
      setJourney(res.data.data);
      alert("Journey Started");
    } catch (error) {
      console.log(error);
    } finally {
      setStarting(false);
    }
  };

  useEffect(() => {
    if (!journey) return;

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        socket.emit("share-location", {
          trackingId: journey.journey.trackingId,
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });

        console.log("Location Sent");
      },
      (error) => {
        console.log(error);
      },
      { enableHighAccuracy: true }
    );

    return () => {
      navigator.geolocation.clearWatch(watchId);
    };
  }, [journey]);

  const endJourney = async () => {
    try {
      setEnding(true);
      await api.patch(`/journey/end/${journey.journey._id}`);
      alert("Journey Ended");
      setJourney(null);
    } catch (error) {
      console.log(error);
    } finally {
      setEnding(false);
    }
  };

  const copyLink = () => {
    navigator.clipboard.writeText(journey.trackingLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="jt-root">
      <div className="jt-card">

        {/* Page header */}
        <div className="jt-header">
          <p className="jt-eyebrow">Safety · Live Tracking</p>
          <h1 className="jt-title">Journey Tracking</h1>
          <p className="jt-subtitle">
            Share your live location with trusted contacts during your trip.
          </p>
        </div>

        {/* Idle state — start a journey */}
        {!journey && (
          <div className="jt-panel">
            <div className="jt-field">
              <label className="jt-label">Destination</label>
              <input
                className="jt-input"
                type="text"
                placeholder="Where are you headed?"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
              />
            </div>

            <button
              className="jt-btn jt-btn-start"
              onClick={startJourney}
              disabled={starting}
            >
              {starting ? (
                <>
                  <span className="jt-btn-spinner" />
                  Starting…
                </>
              ) : (
                "🧭 Start Journey"
              )}
            </button>
          </div>
        )}

        {/* Active state — journey in progress */}
        {journey && (
          <div className="jt-active-panel">

            {/* Live status strip */}
            <div className="jt-active-strip">
              <span className="jt-live-dot-wrap">
                <span className="jt-live-dot" />
              </span>
              <span className="jt-active-label">Journey Active</span>
              <span className="jt-active-sublabel">Location sharing on</span>
            </div>

            <div className="jt-active-body">

              {/* Destination + status */}
              <div className="jt-detail-grid">
                <div className="jt-detail">
                  <span className="jt-detail-label">Destination</span>
                  <span className="jt-detail-value">
                    {journey.journey.destination}
                  </span>
                </div>
                <div className="jt-detail">
                  <span className="jt-detail-label">Status</span>
                  <span className="jt-status-pill">
                    ● {journey.journey.status}
                  </span>
                </div>
              </div>

              {/* Tracking link */}
              <div className="jt-link-block">
                <span className="jt-link-label">Tracking Link</span>
                <div className="jt-link-row">
                  <span className="jt-link-icon">🔗</span>
                  <a
                    className="jt-link-text"
                    href={journey.trackingLink}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {journey.trackingLink}
                  </a>
                  <button className="jt-copy-btn" onClick={copyLink}>
                    {copied ? "Copied!" : "Copy"}
                  </button>
                </div>
              </div>

              {/* GPS sharing note */}
              <div className="jt-gps-note">
                <span className="jt-gps-icon">📡</span>
                Your live GPS location is being broadcast to this link.
              </div>

              {/* End journey */}
              <button
                className="jt-btn jt-btn-end"
                onClick={endJourney}
                disabled={ending}
              >
                {ending ? (
                  <>
                    <span className="jt-btn-spinner" />
                    Ending…
                  </>
                ) : (
                  "⏹️ End Journey"
                )}
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default JourneyTracking;