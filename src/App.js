import React, { useReducer, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import BookingForm from "./components/BookingForm";
import ConfirmedBooking from "./components/ConfirmedBooking";
import Footer from "./components/Footer";
import "./App.css";

// Seeded time generator so available times dynamically respond to selected date
export function fetchAvailableTimes(dateString) {
  const baseTimes = ["17:00", "18:00", "19:00", "20:00", "21:00", "22:00"];
  if (!dateString) return baseTimes;

  const day = new Date(dateString).getDate();
  return baseTimes.filter((_, idx) => (day + idx) % 4 !== 0);
}

export function initializeTimes() {
  const today = new Date().toISOString().split("T")[0];
  return fetchAvailableTimes(today);
}

export function updateTimes(state, action) {
  switch (action.type) {
    case "UPDATE_TIMES":
      return fetchAvailableTimes(action.date);
    default:
      return state;
  }
}

function App() {
  const [availableTimes, dispatchTimes] = useReducer(
    updateTimes,
    [],
    initializeTimes
  );
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const handleSubmitForm = (formData) => {
    setConfirmedBooking(formData);
  };

  const handleReset = () => {
    setConfirmedBooking(null);
  };

  return (
    <div className="app-shell" id="top">
      <Header onReset={handleReset} />
      <main>
        <Hero />
        {confirmedBooking ? (
          <ConfirmedBooking
            bookingDetails={confirmedBooking}
            onReset={handleReset}
          />
        ) : (
          <BookingForm
            availableTimes={availableTimes}
            dispatchTimes={dispatchTimes}
            submitForm={handleSubmitForm}
          />
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;
