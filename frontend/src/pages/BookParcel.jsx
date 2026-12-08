
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function BookParcel() {
  const navigate = useNavigate();

  const [hubs, setHubs] = useState([]);
  const [form, setForm] = useState({
    originHubId: "",
    destinationCity: "",
    weightKg: "",
    serviceType: "standard"
  });

  const [message, setMessage] = useState("");
  const [trackingId, setTrackingId] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchHubs = async () => {
      try {
        const response = await api.get("/hubs");
        setHubs(response.data.hubs || []);
      } catch (error) {
        setMessage("Unable to load hubs. Please try again.");
      }
    };

    fetchHubs();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setTrackingId("");
    setLoading(true);

    try {
      const response = await api.post("/parcels", {
        ...form,
        weightKg: Number(form.weightKg)
      });

      setTrackingId(response.data.parcel.trackingId);
      setMessage("Parcel booked successfully!");

      setForm({
        originHubId: "",
        destinationCity: "",
        weightKg: "",
        serviceType: "standard"
      });

    } catch (error) {
      setMessage(
        error.response?.data?.message || "Parcel booking failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>SwiftParcel</h1>
        <h2>Book Your Parcel</h2>
        <p>Enter parcel details below</p>

        <label>Origin Hub</label>
        <select
          name="originHubId"
          value={form.originHubId}
          onChange={handleChange}
          required
        >
          <option value="">Select Origin Hub</option>

          {hubs.map((hub) => (
            <option key={hub._id} value={hub._id}>
              {hub.city || hub.name}
            </option>
          ))}
        </select>

        <input
          type="text"
          name="destinationCity"
          placeholder="Destination City"
          value={form.destinationCity}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="weightKg"
          placeholder="Parcel Weight (KG)"
          min="0.1"
          max="30"
          step="0.1"
          value={form.weightKg}
          onChange={handleChange}
          required
        />

        <label>Service Type</label>
        <select
          name="serviceType"
          value={form.serviceType}
          onChange={handleChange}
        >
          <option value="standard">Standard</option>
          <option value="express">Express</option>
        </select>

        <button type="submit" disabled={loading}>
          {loading ? "Booking..." : "Book Parcel"}
        </button>

        {message && <p>{message}</p>}

        {trackingId && (
          <div>
            <h3>Your Tracking ID</h3>
            <p>{trackingId}</p>
          </div>
        )}

        <button
          type="button"
          onClick={() => navigate("/dashboard")}
        >
          Back to Dashboard
        </button>
      </form>
    </div>
  );
}

export default BookParcel;
