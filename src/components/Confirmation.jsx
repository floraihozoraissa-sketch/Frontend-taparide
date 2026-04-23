import React, { useContext } from "react";
import { FlightContext } from "../context/FlightContext";
import confirmationImg from "../assets/images/confirmation.jpg";

function Confirmation() {
  const { ticketId, flight, resetBooking } = useContext(FlightContext);

  if (!ticketId) {
    return (
      <section className="confirmation">
        <h2>No confirmation</h2>
        <p>Complete payment to see confirmation.</p>
      </section>
    );
  }

  return (
    <section className="confirmation">
      <img src={confirmationImg} alt="Success" className="banner" />
      <h2>Payment Successful</h2>
      <p>Your booking is confirmed.</p>
      {flight && (
        <div className="summary">
          <p><strong>From:</strong> {flight.from}</p>
          <p><strong>To:</strong> {flight.to}</p>
          <p><strong>Date:</strong> {flight.date}</p>
          <p><strong>Passengers:</strong> {flight.passengers}</p>
        </div>
      )}
      <p><strong>Ticket ID:</strong> {ticketId}</p>
      <div className="actions">
        <button onClick={() => { resetBooking(); window.location.href = "/"; }}>Done</button>
      </div>
    </section>
  );
}

export default Confirmation;
