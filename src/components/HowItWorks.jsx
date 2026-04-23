import React from "react";

function HowItWorks() {
  return (
    <section className="how-it-works">
      <div className="shell">
        <h2>How TapaRide Works</h2>
        <p className="section-note">Simple, transparent, and designed for your convenience.</p>

        <div className="steps-line" />
        <div className="steps-grid">
          <article className="step-item">
            <div className="step-icon">
              <span className="step-count">1</span>
              🔎
            </div>
            <h3>Search &amp; Compare</h3>
            <p>Enter your route details to find available buses or calculate parcel delivery rates instantly.</p>
          </article>

          <article className="step-item">
            <div className="step-icon">
              <span className="step-count">2</span>
              ☑
            </div>
            <h3>Book Securely</h3>
            <p>Select your preferred option, choose seats, and pay securely using Mobile Money or Card.</p>
          </article>

          <article className="step-item">
            <div className="step-icon">
              <span className="step-count">3</span>
              ⛓
            </div>
            <h3>Travel or Track</h3>
            <p>Board with your digital ticket, or track your parcel&apos;s journey in real-time until delivery.</p>
          </article>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
