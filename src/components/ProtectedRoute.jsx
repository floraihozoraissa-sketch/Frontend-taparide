import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { FlightContext } from "../context/FlightContext";

function ProtectedRoute({ children, step }) {
  const { flight, ticketId } = useContext(FlightContext);

  if (step === "booking" && !flight) return <Navigate to="/flight" replace />;
  if (step === "payment" && !flight) return <Navigate to="/flight" replace />;
  if (step === "confirmation" && !ticketId) return <Navigate to="/flight" replace />;

  return children;
}

export default ProtectedRoute;
