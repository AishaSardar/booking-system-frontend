import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { token, admin, logout } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");

  const fetchBookings = async () => {
    try {
      const res = await axios.get(
        `${process.env.REACT_APP_API_URL}/api/bookings`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setBookings(res.data);
    } catch (err) {
      setError("Failed to fetch bookings.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await axios.put(
        `${process.env.REACT_APP_API_URL}/api/bookings/${id}`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchBookings();
    } catch (err) {
      alert("Failed to update booking.");
    }
  };

  const deleteBooking = async (id) => {
    if (!window.confirm("Are you sure you want to delete this booking?")) return;
    try {
      await axios.delete(
        `${process.env.REACT_APP_API_URL}/api/bookings/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchBookings();
    } catch (err) {
      alert("Failed to delete booking.");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/admin");
  };

  const filteredBookings = bookings.filter((b) =>
    filter === "all" ? true : b.status === filter
  );

  const counts = {
    all: bookings.length,
    pending: bookings.filter((b) => b.status === "pending").length,
    confirmed: bookings.filter((b) => b.status === "confirmed").length,
    cancelled: bookings.filter((b) => b.status === "cancelled").length,
  };

  const statusColor = (status) => {
    if (status === "confirmed") return "status-confirmed";
    if (status === "cancelled") return "status-cancelled";
    return "status-pending";
  };

  return (
    <div className="dashboard">

      {/* NAVBAR */}
      <nav className="dash-navbar">
        <div className="dash-nav-container">
          <div className="logo">📅 ConsultBook — Admin</div>
          <div className="nav-right">
            <span className="admin-email">👤 {admin?.email}</span>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="dash-container">

        {/* STATS */}
        <div className="stats-grid">
          {[
            { label: "Total Bookings", count: counts.all, icon: "📋", color: "#4f46e5" },
            { label: "Pending", count: counts.pending, icon: "⏳", color: "#f59e0b" },
            { label: "Confirmed", count: counts.confirmed, icon: "✅", color: "#10b981" },
            { label: "Cancelled", count: counts.cancelled, icon: "❌", color: "#ef4444" },
          ].map((stat) => (
            <div key={stat.label} className="stat-card">
              <div className="stat-icon" style={{ background: stat.color + "15" }}>
                {stat.icon}
              </div>
              <div>
                <div className="stat-count" style={{ color: stat.color }}>
                  {stat.count}
                </div>
                <div className="stat-label">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* FILTER TABS */}
        <div className="filter-tabs">
          {["all", "pending", "confirmed", "cancelled"].map((f) => (
            <button
              key={f}
              className={`filter-tab ${filter === f ? "active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)} ({counts[f]})
            </button>
          ))}
        </div>

        {/* BOOKINGS TABLE */}
        {loading ? (
          <div className="loading">Loading bookings...</div>
        ) : error ? (
          <div className="error-msg">{error}</div>
        ) : filteredBookings.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <p>No {filter === "all" ? "" : filter} bookings found.</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="bookings-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Service</th>
                  <th>Date & Time</th>
                  <th>Message</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredBookings.map((booking) => (
                  <tr key={booking._id}>
                    <td>
                      <div className="customer-name">{booking.name}</div>
                      <div className="customer-email">{booking.email}</div>
                    </td>
                    <td>{booking.service}</td>
                    <td>
                      <div>{booking.date}</div>
                      <div className="time-slot">{booking.time}</div>
                    </td>
                    <td>
                      <div className="message-cell">
                        {booking.message || "—"}
                      </div>
                    </td>
                    <td>
                      <span className={`status-badge ${statusColor(booking.status)}`}>
                        {booking.status}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        {booking.status !== "confirmed" && (
                          <button
                            className="btn-confirm"
                            onClick={() => updateStatus(booking._id, "confirmed")}
                          >
                            Confirm
                          </button>
                        )}
                        {booking.status !== "cancelled" && (
                          <button
                            className="btn-cancel"
                            onClick={() => updateStatus(booking._id, "cancelled")}
                          >
                            Cancel
                          </button>
                        )}
                        <button
                          className="btn-delete"
                          onClick={() => deleteBooking(booking._id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
};

export default AdminDashboard;