import React from "react";
import { Link } from "react-router-dom";
import busImg from "../assets/images/bus.jpg";
import parcelImg from "../assets/images/parcel.jpg";

function Services() {
  return (
    <section className="services">
      <div className="shell">
        <h2>Our Core Services</h2>
        <p className="section-note">
          Seamless logistics solutions tailored for your inter-city travel and delivery needs.
        </p>

        <div className="service-grid">
          <article className="service-card">
            <img src={busImg} alt="Bus interior" />
            <div className="service-body">
              <span className="service-icon">🚌</span>
              <h3>Book a Bus</h3>
              <p>
                Travel comfortably across Rwanda with our network of premium buses.
                Real-time availability, secure payments, and digital tickets.
              </p>
              <Link to="/bus">Find Routes</Link>
            </div>
          </article>

          <article className="service-card">
            <img src={parcelImg} alt="Parcel delivery boxes" />
            <div className="service-body">
              <span className="service-icon">📦</span>
              <h3>Send a Parcel</h3>
              <p>
                Fast, reliable, and trackable parcel delivery between major cities.
                From small envelopes to large cargo, we handle it with care.
              </p>
              <Link to="/parcel">Get a Quote</Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Services;
