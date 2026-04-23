import React from "react";
import { Link } from "react-router-dom";

function OfflinePage() {
  return (
    <section className="status-page">
      <div className="status-card">
        <h1>Offline</h1>
        <h2>No Internet Connection</h2>
        <p>Please check your network and try again. Some features are unavailable offline.</p>
        <div className="status-actions">
          <Link to="/" onClick={() => window.location.reload()}>Retry</Link>
          <Link to="/support" className="ghost">Get Help</Link>
        </div>
      </div>
    </section>
  );
}

export default OfflinePage;
