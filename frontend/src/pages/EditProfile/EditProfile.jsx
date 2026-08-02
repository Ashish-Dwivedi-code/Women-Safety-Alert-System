import { useEffect, useState } from "react";
import api from "../../api/axios";
import { useNavigate } from "react-router-dom";
import "./EditProfile.css";

const EditProfile = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get("/users/current-user");
        setEmail(res.data.data.email);
        setPhone(res.data.data.phone);
      } catch (error) {
        console.log(error);
      } finally {
        setFetching(false);
      }
    };

    fetchProfile();
  }, []);

  const updateProfile = async () => {
    try {
      setLoading(true);
      await api.patch("/users/update-account", { email, phone });
      alert("Profile Updated Successfully");
      navigate("/profile");
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ep-root">
      <div className="ep-card">

        {/* Back button */}
        <button className="ep-back" onClick={() => navigate("/profile")}>
          ← Back to Profile
        </button>

        {/* Page header */}
        <div className="ep-header">
          <p className="ep-eyebrow">Account · Edit</p>
          <h1 className="ep-title">Edit Profile</h1>
          <p className="ep-subtitle">
            Update your contact details below.
          </p>
        </div>

        {/* Form panel */}
        <div className="ep-panel">
          <div className="ep-field">
            <label className="ep-label">Email</label>
            <input
              className={`ep-input${fetching ? " ep-skeleton" : ""}`}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={fetching}
            />
          </div>

          <div className="ep-field">
            <label className="ep-label">Phone</label>
            <input
              className={`ep-input${fetching ? " ep-skeleton" : ""}`}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              disabled={fetching}
            />
          </div>

          <div className="ep-actions">
            <button
              className="ep-btn ep-btn-save"
              onClick={updateProfile}
              disabled={loading || fetching}
            >
              {loading ? (
                <>
                  <span className="ep-btn-spinner" />
                  Updating…
                </>
              ) : (
                "Save Changes"
              )}
            </button>

            <button
              className="ep-btn ep-btn-cancel"
              onClick={() => navigate("/profile")}
            >
              Cancel
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default EditProfile;