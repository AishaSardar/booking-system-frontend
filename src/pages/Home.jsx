import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Home.css";

const services = [
  "Business Coaching",
  "Career Consultation",
  "Financial Advisory",
  "Life Coaching",
  "Marketing Strategy",
  "Legal Consultation",
];

const timeSlots = [
  "09:00 AM", "10:00 AM", "11:00 AM",
  "12:00 PM", "01:00 PM", "02:00 PM",
  "03:00 PM", "04:00 PM", "05:00 PM",
];

const Home = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    date: "",
    time: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await axios.post(
        `${process.env.REACT_APP_API_URL}/api/bookings`,
        formData
      );
      navigate("/success");
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Get today's date in YYYY-MM-DD format to disable past dates
  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="home">

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">📅 ConsultBook</div>
          <a href="/admin" className="admin-link">Admin Login</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <span className="badge">✨ Professional Consulting</span>
          <h1>Book Your <span className="highlight">Consultation</span> Session</h1>
          <p>Schedule a session with our expert consultants. We're here to help you grow.</p>
        </div>
      </section>

      {/* BOOKING FORM */}
      <section className="booking-section">
        <div className="booking-container">

          <div className="booking-info">
            <h2>Why Choose Us?</h2>
            <div className="info-card">
              <span>🎯</span>
              <div>
                <h4>Expert Consultants</h4>
                <p>Work with industry-leading professionals.</p>
              </div>
            </div>
            <div className="info-card">
              <span>⚡</span>
              <div>
                <h4>Instant Confirmation</h4>
                <p>Get email confirmation immediately after booking.</p>
              </div>
            </div>
            <div className="info-card">
              <span>🔒</span>
              <div>
                <h4>100% Confidential</h4>
                <p>Your information is always kept private.</p>
              </div>
            </div>
            <div className="info-card">
              <span>📱</span>
              <div>
                <h4>Flexible Scheduling</h4>
                <p>Choose a time that works best for you.</p>
              </div>
            </div>
          </div>

          <div className="booking-form-wrapper">
            <h2>Book an Appointment</h2>
            <p className="form-subtitle">Fill in the details below and we'll confirm your booking.</p>

            {error && <div className="error-msg">{error}</div>}

            <form onSubmit={handleSubmit} className="booking-form">

              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Service</label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a service</option>
                  {services.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Date</label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    min={today}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Time</label>
                  <select
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a time</option>
                    {timeSlots.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Message (Optional)</label>
                <textarea
                  name="message"
                  placeholder="Tell us about your goals or any specific questions..."
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                />
              </div>

              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? "Booking..." : "Book Appointment →"}
              </button>

            </form>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Home;