import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FlightContext } from "../context/FlightContext";

function Hero() {
  const navigate = useNavigate();
  const { searchFlight } = useContext(FlightContext);

  const handleSearch = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const from = formData.get("from");
    const to = formData.get("to");
    const date = formData.get("date");
    const passengers = formData.get("passengers");

    searchFlight({
      from,
      to,
      date,
      passengers,
      company: "Volcano Express",
      depart: "08:00",
      arrive: "11:30",
      duration: "3h 30m",
      price: "3,500"
    });
    navigate("/bus");
  };

  return (
    <section className="hero-section">
      <div className="hero-bg" />
      <div className="shell hero-content">
        <div className="hero-left">
          <h1>
            Travel smart.
            <br />
            Deliver fast.
          </h1>
          <p>
            Book premium bus tickets or send parcels securely across Rwanda.
            The easiest way to move you and your goods.
          </p>

          <div className="hero-actions">
            <Link to="/bus" className="btn btn-primary">Get Started</Link>
            <Link to="/info/app" className="btn btn-ghost">Download App</Link>
          </div>
        </div>

        <div className="booking-card">
          <div className="booking-tabs">
            <button type="button" className="active">Bus Tickets</button>
            <Link to="/parcel">Send Parcel</Link>
          </div>

          <form className="booking-grid" onSubmit={handleSearch}>
            <label>
              <span>From</span>
              <select name="from" defaultValue="Kigali (Nyabugogo)">
                <option>Kigali (Nyabugogo)</option>
                <option>Muhanga</option>
                <option>Huye</option>
              </select>
            </label>
            <label>
              <span>To</span>
              <select name="to" defaultValue="Musanze">
                <option>Musanze</option>
                <option>Rubavu</option>
                <option>Rusizi</option>
              </select>
            </label>
            <label>
              <span>Date</span>
              <input name="date" type="date" defaultValue="2025-07-15" />
            </label>
            <label>
              <span>Passengers</span>
              <select name="passengers" defaultValue="1">
                <option value="1">1 Passenger</option>
                <option value="2">2 Passengers</option>
                <option value="3">3 Passengers</option>
              </select>
            </label>
            <button type="submit" className="search-btn">Search Buses</button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Hero;
