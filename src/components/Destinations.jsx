import React from "react";
import { Link } from "react-router-dom";
import busImg from "../assets/images/hero.jpg";
import parcelImg from "../assets/images/bus.jpg";
import flightImg from "../assets/images/flight.jpg";

function Destinations() {
  return (
    <section className="destinations">
      <div className="shell">
        <div className="section-head">
          <div>
            <h2>Popular Destinations</h2>
            <p className="section-note">Explore Rwanda's most frequently traveled routes.</p>
          </div>
          <Link to="/bus" className="view-link">View all routes</Link>
        </div>

        <div className="destination-grid">
          <article className="destination-card">
            <img src={busImg} alt="Musanze hills" />
            <div className="destination-overlay">
              <span>Northern Province</span>
              <h3>Musanze</h3>
              <p>Explore the home of mountain gorillas and stunning volcanic landscapes.</p>
            </div>
          </article>

          <article className="destination-card">
            <img src={parcelImg} alt="Huye center" />
            <div className="destination-overlay">
              <span>Southern Province</span>
              <h3>Huye</h3>
              <p>Discover the cultural heartland and academic center of Rwanda.</p>
            </div>
          </article>

          <article className="destination-card">
            <img src={flightImg} alt="Gisenyi lakeside" />
            <div className="destination-overlay">
              <span>Western Province</span>
              <h3>Gisenyi</h3>
              <p>Relax by the shores of Lake Kivu and enjoy the resort town vibe.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Destinations;
