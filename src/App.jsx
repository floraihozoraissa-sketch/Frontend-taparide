import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import BusBooking from "./pages/BusBooking";
import Parcel from "./pages/Parcel";
import Flight from "./pages/Flight";
import TrackPage from "./pages/TrackPage";
import SupportPage from "./pages/SupportPage";
import DashboardPage from "./pages/DashboardPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import InfoPage from "./pages/InfoPage";
import NotFoundPage from "./pages/NotFoundPage";

import BookingPage from "./pages/BookingPage";
import PaymentPage from "./pages/PaymentPage";
import ConfirmationPage from "./pages/ConfirmationPage";

import ProtectedRoute from "./components/ProtectedRoute";
import AppLayout from "./components/AppLayout";

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/bus" element={<BusBooking />} />
        <Route path="/parcel" element={<Parcel />} />
        <Route path="/flight" element={<Flight />} />
        <Route path="/track" element={<TrackPage />} />
        <Route path="/support" element={<SupportPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/info/:slug" element={<InfoPage />} />

        <Route
          path="/booking"
          element={
            <ProtectedRoute step="booking">
              <BookingPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/payment"
          element={
            <ProtectedRoute step="payment">
              <PaymentPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/confirmation"
          element={
            <ProtectedRoute step="confirmation">
              <ConfirmationPage />
            </ProtectedRoute>
          }
        />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
