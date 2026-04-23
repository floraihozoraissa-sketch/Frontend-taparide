import React from "react";
import { Link, useNavigate } from "react-router-dom";

function SignupPage() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <section className="auth-page">
      <div className="auth-card">
        <h2>Sign Up</h2>
        <p>Create your TapaRide account and start booking in minutes.</p>
        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input type="text" placeholder="Your name" required />
          <label>Email</label>
          <input type="email" placeholder="name@example.com" required />
          <label>Password</label>
          <input type="password" placeholder="••••••••" required />
          <button type="submit">Create Account</button>
        </form>
        <p className="auth-alt">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </div>
    </section>
  );
}

export default SignupPage;
