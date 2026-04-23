import React from "react";
import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <section className="status-page">
      <div className="status-card">
        <h1>404</h1>
        <h2>Page Not Found</h2>
        <p>The page you are trying to reach does not exist or was moved.</p>
        <div className="status-actions">
          <Link to="/">Go Home</Link>
          <Link to="/support" className="ghost">Contact Support</Link>
        </div>
      </div>
    </section>
  );
}

export default NotFoundPage;
