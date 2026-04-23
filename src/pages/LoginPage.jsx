import React from "react";
import { Link, useNavigate } from "react-router-dom";

function LoginPage() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <section className="auth-page">
      <div className="auth-card">
        <h2>Log In</h2>
        <p>Welcome back. Sign in to manage trips, parcels, and payments.</p>
        <form onSubmit={handleSubmit}>
          <label>Email</label>
          <input type="email" placeholder="name@example.com" required />
          <label>Password</label>
          <input type="password" placeholder="••••••••" required />
          <button type="submit">Log In</button>
        </form>
        <p className="auth-alt">
          No account yet? <Link to="/signup">Create one</Link>
        </p>
      </div>
    </section>
  );
}

export default LoginPage;
