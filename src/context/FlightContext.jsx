import React, { createContext, useState } from "react";

export const FlightContext = createContext();

export function FlightProvider({ children }) {
  const [flight, setFlight] = useState(null);
  const [ticketId, setTicketId] = useState(null);

  const searchFlight = (data) => {
    setFlight(data);
    setTicketId(null);
  };
  if (!children) return null;

  const confirmPayment = () => {
    const id = "TAP" + Math.floor(100000 + Math.random() * 900000);
    setTicketId(id);
  };

  const resetBooking = () => {
    setFlight(null);
    setTicketId(null);
  };

  return (
    <FlightContext.Provider value={{ flight, ticketId, searchFlight, confirmPayment, resetBooking }}>
      {children}
    </FlightContext.Provider>
  );
}
