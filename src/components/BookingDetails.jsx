import React, { useContext, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FlightContext } from "../context/FlightContext";

function BookingDetails() {
  const { flight } = useContext(FlightContext);
  const navigate = useNavigate();
  const [selectedSeats, setSelectedSeats] = useState(["A2", "B2"]);

  const seats = useMemo(
    () => [
      "A1", "A2", "A3", "A4",
      "B1", "B2", "B3", "B4",
      "C1", "C2", "C3", "C4",
      "D1", "D2", "D3", "D4",
      "E1", "E2", "E3", "E4",
      "F1", "F2", "F3", "F4",
      "G1", "G2", "G3", "G4",
      "H1", "H2", "H3", "H4"
    ],
    []
  );
  const bookedSeats = ["A1", "A4", "B4", "C1", "D3", "E1", "H4"];
  const maxSeats = 4;

  if (!flight) {
    return (
      <section className="booking-details">
        <h2>No booking data</h2>
        <p>Please search for a bus or flight first.</p>
      </section>
    );
  }

  const toggleSeat = (seat) => {
    if (bookedSeats.includes(seat)) return;
    setSelectedSeats((prev) => {
      if (prev.includes(seat)) return prev.filter((item) => item !== seat);
      if (prev.length >= maxSeats) return prev;
      return [...prev, seat];
    });
  };

  const price = Number((flight.price || "3500").replace(/,/g, ""));
  const subtotal = price * Math.max(selectedSeats.length, 1);
  const serviceFee = 200;
  const discount = 100;
  const total = subtotal + serviceFee - discount;

  return (
    <section className="seat-booking-page">
      <div className="seat-topbar">
        <div className="shell seat-topbar-inner">
          <button type="button" onClick={() => navigate("/bus")}>← Back to Results</button>
          <p>
            <strong>{flight.company || "Volcano Express"}</strong>
            <span>{flight.from} → {flight.to}</span>
            <span>{flight.date || "Tue, 15 Jul 2025"} · {flight.depart || "08:00 AM"}</span>
          </p>
          <small>Select up to {maxSeats} seats per booking</small>
        </div>
      </div>

      <div className="shell seat-layout">
        <div className="seat-main">
          <div className="seat-card">
            <h2>Choose Your Seats</h2>
            <p>Click on available seats to select them</p>
            <div className="seat-legend">
              <span><i className="legend-box available" /> Available</span>
              <span><i className="legend-box selected" /> Selected</span>
              <span><i className="legend-box booked" /> Booked</span>
            </div>

            <div className="bus-grid">
              {seats.map((seat) => {
                const isBooked = bookedSeats.includes(seat);
                const isSelected = selectedSeats.includes(seat);
                return (
                  <button
                    key={seat}
                    type="button"
                    className={`seat ${isBooked ? "booked" : ""} ${isSelected ? "selected" : ""}`}
                    onClick={() => toggleSeat(seat)}
                  >
                    {seat}
                  </button>
                );
              })}
            </div>
            <div className="seat-selected">
              <strong>{selectedSeats.length} seats selected</strong>
              <span>{selectedSeats.join(", ") || "None"}</span>
            </div>
          </div>

          <div className="passenger-card">
            <h3>Passenger Details</h3>
            <p>Fill in details for each selected seat</p>
            <form>
              {selectedSeats.map((seat, index) => (
                <div key={seat} className="passenger-row">
                  <div className="passenger-header">
                    <strong>Passenger {index + 1}</strong>
                    <span>Seat {seat}</span>
                  </div>
                  <div className="passenger-grid">
                    <input type="text" placeholder="Full name" required />
                    <input type="tel" placeholder="+250 7XX XXX XXX" required />
                    <input type="email" placeholder="Email address" required />
                  </div>
                </div>
              ))}
            </form>
          </div>
        </div>

        <aside className="summary-side">
          <div className="summary-card">
            <h3>Booking Summary</h3>
            <p className="summary-company">{flight.company || "Volcano Express"}</p>
            <div className="summary-route">
              <div>
                <strong>{flight.from}</strong>
                <span>{flight.depart || "08:00 AM"}</span>
              </div>
              <span>{flight.duration || "3h 30m"}</span>
              <div>
                <strong>{flight.to}</strong>
                <span>{flight.arrive || "11:30 AM"}</span>
              </div>
            </div>
            <div className="summary-seats">
              <span>Selected Seats</span>
              <p>{selectedSeats.join(", ") || "None"}</p>
            </div>
          </div>

          <div className="summary-card">
            <h3>Price Breakdown</h3>
            <div className="price-line">
              <span>Ticket × {Math.max(selectedSeats.length, 1)}</span>
              <strong>{subtotal.toLocaleString()} RWF</strong>
            </div>
            <div className="price-line">
              <span>Service Fee</span>
              <strong>{serviceFee.toLocaleString()} RWF</strong>
            </div>
            <div className="price-line discount">
              <span>Online Discount</span>
              <strong>-{discount.toLocaleString()} RWF</strong>
            </div>
            <div className="price-line total">
              <span>Total Amount</span>
              <strong>{total.toLocaleString()} RWF</strong>
            </div>
          </div>

          <button
            type="button"
            className="proceed-btn"
            onClick={() => navigate("/payment")}
          >
            Proceed to Payment
          </button>
        </aside>
      </div>
    </section>
  );
}

export default BookingDetails;
