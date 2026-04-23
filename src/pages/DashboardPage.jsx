import React from "react";
import { Link } from "react-router-dom";

function DashboardPage() {
  const trips = [
    { route: "Kigali → Musanze", date: "Sat, 22 Jun 2025", time: "07:30 AM", bookingId: "#TR-00812", seat: "12", seatClass: "Standard", price: "RWF 4,500" },
    { route: "Kigali → Huye", date: "Mon, 30 Jun 2025", time: "09:00 AM", bookingId: "#TR-00834", seat: "5", seatClass: "VIP", price: "RWF 6,000" },
    { route: "Musanze → Gisenyi", date: "Thu, 10 Jul 2025", time: "11:15 AM", bookingId: "#TR-00851", seat: "25", seatClass: "Standard", price: "RWF 3,200" }
  ];

  return (
    <section className="dashboard-page">
      <div className="shell dashboard-layout">
        <aside className="dashboard-sidebar">
          <div className="sidebar-profile">
            <div className="avatar">JU</div>
            <div>
              <strong>Jean Uwimana</strong>
              <p>jean.uwimana@email.com</p>
            </div>
          </div>

          <div className="profile-alert">
            <h4>Complete Your Profile</h4>
            <p>Add phone number & ID to unlock all features.</p>
          </div>

          <nav className="sidebar-nav">
            <Link to="/dashboard">Dashboard</Link>
            <a href="#my-trips" className="active">My Trips</a>
            <a href="#my-parcels">My Parcels</a>
            <Link to="/info/corporate">Payment Methods</Link>
            <Link to="/support">Settings</Link>
          </nav>
        </aside>

        <main className="dashboard-main">
          <div className="dashboard-hero">
            <div className="dashboard-hero-band" />
            <div className="dashboard-hero-content">
              <div className="hero-user">
                <div className="avatar large">JU</div>
                <div>
                  <h2>Jean Uwimana</h2>
                  <p>jean.uwimana@email.com</p>
                </div>
              </div>

              <div className="hero-stats">
                <div><strong>8</strong><span>Trips</span></div>
                <div><strong>3</strong><span>Parcels</span></div>
                <div><strong>Paid</strong><span>RWF</span></div>
                <button type="button">Edit Profile</button>
              </div>
            </div>

            <div className="profile-progress">
              <div className="progress-line"><i /></div>
              <p>Profile 65% complete <Link to="/support">Complete now</Link></p>
            </div>
          </div>

          <section className="dashboard-card" id="my-trips">
            <div className="card-head">
              <h3>My Trips</h3>
              <button type="button">+ Book New Trip</button>
            </div>
            <div className="tab-row">
              <span className="active">Upcoming</span>
              <span>Past</span>
              <span>Cancelled</span>
            </div>

            <div className="trip-list">
              {trips.map((trip) => (
                <article className="trip-item" key={trip.bookingId}>
                  <div className="trip-icon">🚌</div>
                  <div className="trip-content">
                    <h4>{trip.route}</h4>
                    <p>{trip.date} · {trip.time}</p>
                    <p>
                      Booking ID: <strong>{trip.bookingId}</strong> · Seat: <strong>{trip.seat}</strong> · Class: <strong>{trip.seatClass}</strong>
                    </p>
                  </div>
                  <div className="trip-actions">
                    <strong>{trip.price}</strong>
                    <div>
                      <Link to="/confirmation" className="light">Ticket</Link>
                      <Link to="/booking">View Details</Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="dashboard-card" id="my-parcels">
            <div className="card-head">
              <h3>My Parcels</h3>
              <div className="head-links">
                <Link to="/track">View All</Link>
                <Link to="/parcel">+ Send Parcel</Link>
              </div>
            </div>
            <div className="parcel-table">
              <div className="parcel-row header">
                <span>Tracking ID / Route</span>
                <span>Sender</span>
                <span>Date Sent</span>
                <span>Status</span>
                <span>Action</span>
              </div>
              <div className="parcel-row">
                <span>#TP-29814 · Kigali → Huye</span>
                <span>Jean Uwimana</span>
                <span>22 Jun 2025</span>
                <span className="status">In Transit</span>
                <Link to="/track">Track</Link>
              </div>
            </div>
          </section>
        </main>
      </div>
    </section>
  );
}

export default DashboardPage;
