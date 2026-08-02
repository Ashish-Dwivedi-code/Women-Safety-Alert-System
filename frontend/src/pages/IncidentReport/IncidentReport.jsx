import { useState } from "react";
import api from "../../api/axios";
import "./IncidentReport.css";

const IncidentReport = () => {
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const submitReport = async () => {
    if (!category || !description) {
      alert("Please fill all required fields");
      return;
    }

    setLoading(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const latitude = position.coords.latitude;
          const longitude = position.coords.longitude;

          const formData = new FormData();
          formData.append("category", category);
          formData.append("description", description);
          formData.append("latitude", latitude);
          formData.append("longitude", longitude);

          if (image) {
            formData.append("image", image);
          }

          await api.post("/incidents", formData, {
            headers: { "Content-Type": "multipart/form-data" },
          });

          alert("Incident Report Submitted Successfully");

          setCategory("");
          setDescription("");
          setImage(null);
        } catch (error) {
          console.log(error);
          alert(
            error.response?.data?.message || "Failed to submit incident"
          );
        } finally {
          setLoading(false);
        }
      },
      (error) => {
        console.log(error);
        alert("Location access denied");
        setLoading(false);
      }
    );
  };

  return (
    <div className="ir-root">
      <div className="ir-card">

        {/* Page header */}
        <div className="ir-header">
          <p className="ir-eyebrow">Safety · Report</p>
          <h1 className="ir-title">Report Incident</h1>
          <p className="ir-subtitle">
            Your report helps keep the community safer. Location is
            attached automatically.
          </p>
        </div>

        {/* Form panel */}
        <div className="ir-panel">

          {/* Category */}
          <div className="ir-field">
            <label className="ir-label">
              Category <span className="ir-required">*</span>
            </label>
            <select
              className="ir-select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">Select Category</option>
              <option value="Harassment">Harassment</option>
              <option value="Stalking">Stalking</option>
              <option value="Theft">Theft</option>
              <option value="Assault">Assault</option>
              <option value="Unsafe Area">Unsafe Area</option>
              <option value="Others">Others</option>
            </select>
          </div>

          {/* Description */}
          <div className="ir-field">
            <label className="ir-label">
              Description <span className="ir-required">*</span>
            </label>
            <textarea
              className="ir-textarea"
              rows="5"
              placeholder="Describe the incident"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* Image upload */}
          <div className="ir-field">
            <label className="ir-label">Photo (optional)</label>
            <label htmlFor="imageUpload" className="ir-upload-label">
              📷 Send Image
            </label>
            <input
              id="imageUpload"
              className="ir-upload-input"
              type="file"
              accept="image/*"
              capture="environment"
              onChange={(e) => setImage(e.target.files[0])}
            />
          </div>

          {/* Image preview */}
          {image && (
            <div className="ir-preview">
              <p className="ir-preview-label">Image Preview</p>
              <img
                className="ir-preview-img"
                src={URL.createObjectURL(image)}
                alt="preview"
              />
              <button
                type="button"
                className="ir-preview-remove"
                onClick={() => setImage(null)}
                aria-label="Remove image"
              >
                ✕
              </button>
            </div>
          )}

          {/* Submit */}
          <button
            className="ir-btn-submit"
            onClick={submitReport}
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="ir-btn-spinner" />
                Submitting…
              </>
            ) : (
              "🚨 Submit Report"
            )}
          </button>
        </div>

      </div>
    </div>
  );
};

export default IncidentReport;