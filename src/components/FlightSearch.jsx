import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { FlightContext } from "../context/FlightContext";
import flightImg from "../assets/images/flight.jpg";

function FlightSearch() {
  const { searchFlight } = useContext(FlightContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = {
      from: e.target.from.value || "",
      to: e.target.to.value || "",
      date: e.target.date.value || "",
      passengers: e.target.passengers.value || "1"
    };
    searchFlight(data);
    navigate("/booking");
  };

  return (
    <section className="flight-search">
      <img src={flightImg} alt="Flight" className="banner" />
      <h2>Search Flights</h2>
      <form onSubmit={handleSubmit}>
        <label>From</label>
        <input name="from" type="text" placeholder="Departure city" required />
        <label>To</label>
        <input name="to" type="text" placeholder="Destination city" required />
        <label>Date</label>
        <input name="date" type="date" required />
        <label>Passengers</label>
        <input name="passengers" type="number" min="1" defaultValue="1" required />
        <button type="submit">Search</button>
      </form>
    </section>
  );
}

export default FlightSearch;
