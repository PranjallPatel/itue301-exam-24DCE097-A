
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const { customer, logout } = useAuth();

  return (
    <div className="dashboard">
      <nav className="navbar">
        <h2>SwiftParcel</h2>

        <div>
          <span>Welcome, {customer?.name || "Customer"}</span>
          <button onClick={logout}>Logout</button>
        </div>
      </nav>

      <div className="dashboard-content">
        <h1>Customer Dashboard</h1>
        <p>Manage your parcels easily with SwiftParcel.</p>

        <div className="dashboard-cards">
          <Link to="/book" className="dashboard-card">
            <h2>Book Parcel</h2>
            <p>Send a new parcel to your destination.</p>
          </Link>

          <Link to="/parcels" className="dashboard-card">
            <h2>My Parcels</h2>
            <p>View all your booked parcels.</p>
          </Link>

          <Link to="/track" className="dashboard-card">
            <h2>Track Parcel</h2>
            <p>Check your parcel delivery status.</p>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
