import React from "react";
import { useNavigate } from "react-router-dom";
import "./BookingSuccess.css";

const BookingSuccess = () => {
  const navigate = useNavigate();

  return (
    <div className="success-page">
      <div className="success-card">
        <div className="success-icon">⏳</div>
        <h1>Booking Request Sent!</h1>
        <p>
          Your appointment request has been received. We will review and
          confirm your booking shortly. You will receive a confirmation
          email once approved.
        </p>
        <div className="success-details">
          <div className="detail-item">
            <span>📧</span>
            <p>You will receive a confirmation email once admin approves.</p>
          </div>
          <div className="detail-item">
            <span>⏳</span>
            <p>Approval usually takes within a few hours.</p>
          </div>
          <div className="detail-item">
            <span>📞</span>
            <p>Contact us if you need to make changes to your request.</p>
          </div>
        </div>
        <button onClick={() => navigate("/")} className="back-btn">
          ← Book Another Appointment
        </button>
      </div>
    </div>
  );
};

export default BookingSuccess;