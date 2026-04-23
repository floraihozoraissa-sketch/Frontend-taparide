import React from "react";
import { useNavigate } from "react-router-dom";

function SupportPage() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <section className="support-page">
      <h2>Support Center</h2>
      <p>Need help with booking, payment, or parcel delivery? Send us your request.</p>
      <form onSubmit={handleSubmit}>
        <label>Full Name</label>
        <input type="text" placeholder="Your name" required />
        <label>Email Address</label>
        <input type="email" placeholder="name@example.com" required />
        <label>Issue Type</label>
        <select defaultValue="Booking Issue">
          <option>Booking Issue</option>
          <option>Payment Issue</option>
          <option>Parcel Delivery</option>
          <option>Account Help</option>
        </select>
        <label>Message</label>
        <textarea rows="5" placeholder="How can we help you?" required />
        <button type="submit">Submit Request</button>
      </form>
    </section>
  );
}

export default SupportPage;
