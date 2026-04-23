import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { FlightProvider } from "./context/FlightContext";
import "./assets/styles.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <FlightProvider>
        <App />
      </FlightProvider>
    </BrowserRouter>
  </React.StrictMode>
);
