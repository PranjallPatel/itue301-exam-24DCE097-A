
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function MyParcels() {
  const navigate = useNavigate();

  const [parcels, setParcels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const fetchParcels = async () => {
    try {
      const response = await api.get("/parcels/my");
      setParcels(response.data.parcels || []);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to load parcels"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchParcels();
  }, []);

  const cancelParcel = async (id) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this parcel?"
    );

    if (!confirmCancel) return;

    try {
      await api.patch(`/parcels/${id}/cancel`);
      alert("Parcel cancelled successfully!");
      fetchParcels();
    } catch (error) {
      alert(
        error.response?.data?.message || "Unable to cancel parcel"
      );
    }
  };

  return (
    <div className="dashboard-content">
      <h1>My Parcels</h1>
      <p>View and manage your booked parcels.</p>

      <button onClick={() => navigate("/dashboard")}>
        Back to Dashboard
      </button>

      {loading && <p>Loading parcels...</p>}

      {message && <p>{message}</p>}

      {!loading && parcels.length === 0 && (
        <p>No parcels found. Book your first parcel!</p>
      )}

      <div className="dashboard-cards">
        {parcels.map((parcel) => (
          <div className="dashboard-card" key={parcel._id}>
            <h2>Parcel Details</h2>

            <p>
              <strong>Tracking ID:</strong> {parcel.trackingId}
            </p>

            <p>
              <strong>Origin:</strong>{" "}
              {parcel.originHubId?.city || "N/A"}
            </p>

            <p>
              <strong>Destination:</strong> {parcel.destinationCity}
            </p>

            <p>
              <strong>Weight:</strong> {parcel.weightKg} KG
            </p>

            <p>
              <strong>Service:</strong> {parcel.serviceType}
            </p>

            <p>
              <strong>Charge:</strong> ₹{parcel.charge}
            </p>

            <p>
              <strong>Status:</strong> {parcel.status}
            </p>

            {parcel.status === "booked" && (
              <button
                onClick={() => cancelParcel(parcel._id)}
              >
                Cancel Parcel
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyParcels;
