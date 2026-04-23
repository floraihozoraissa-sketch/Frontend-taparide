import React from "react";
import { useNavigate } from "react-router-dom";

function TrackPage() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <section className="track-page">
      <h2>Track Shipment</h2>
      <p>Enter your tracking code to see the latest parcel status and route updates.</p>
      <form onSubmit={handleSubmit}>
        <label>Tracking Code</label>
        <input type="text" placeholder="TRK-2026-001234" required />
        <label>Phone Number (Optional)</label>
        <input type="tel" placeholder="+250 7XX XXX XXX" />
        <button type="submit">Track Now</button>
      </form>
    </section>
  );
}

export default TrackPage;
