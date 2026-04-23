import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { FlightContext } from "../context/FlightContext";

function Payment() {
  const { flight, confirmPayment } = useContext(FlightContext);
  const navigate = useNavigate();

  if (!flight) {
    return (
      <section className="payment">
        <h2>No booking</h2>
        <p>Please search and book a flight first.</p>
      </section>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app validate payment fields here
    confirmPayment();
    navigate("/confirmation");
  };

  return (
    <section className="payment">
      <h2>Payment</h2>
      <form onSubmit={handleSubmit}>
        <label>Card Number</label>
        <input name="card" type="text" placeholder="xxxx-xxxx-xxxx-xxxx" required />
        <label>Expiry</label>
        <input name="expiry" type="text" placeholder="MM/YY" required />
        <label>CVV</label>
        <input name="cvv" type="text" placeholder="123" required />
        <button type="submit">Pay Now</button>
      </form>
    </section>
  );
}

export default Payment;
