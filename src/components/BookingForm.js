import React, { useState } from "react";

function BookingForm({ availableTimes, dispatchTimes, submitForm }) {
  // Get today's date in YYYY-MM-DD format to prevent past-date bookings
  const today = new Date().toISOString().split("T")[0];

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    date: today,
    time: availableTimes[0] || "17:00",
    guests: 2,
    occasion: "Birthday",
    seating: "Standard",
  });

  const [touched, setTouched] = useState({});

  // Validate all fields and return an object of error messages
  const validate = (values) => {
    const errors = {};

    if (!values.fullName.trim()) {
      errors.fullName = "Please enter your full name.";
    } else if (values.fullName.trim().length < 2) {
      errors.fullName = "Name must be at least 2 characters long.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email.trim()) {
      errors.email = "Please enter your email address.";
    } else if (!emailRegex.test(values.email)) {
      errors.email = "Please enter a valid email address.";
    }

    if (!values.date) {
      errors.date = "Please choose a reservation date.";
    } else if (values.date < today) {
      errors.date = "Reservation date cannot be in the past.";
    }

    if (!values.time) {
      errors.time = "Please select an available time slot.";
    }

    const guestCount = Number(values.guests);
    if (!guestCount || guestCount < 1) {
      errors.guests = "At least 1 guest is required.";
    } else if (guestCount > 10) {
      errors.guests = "Maximum 10 guests per online booking. Call us for larger parties.";
    }

    return errors;
  };

  const errors = validate(formData);
  const isFormValid = Object.keys(errors).length === 0;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Update available time slots whenever the date changes
    if (name === "date") {
      dispatchTimes({ type: "UPDATE_TIMES", date: value });
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({
      fullName: true,
      email: true,
      date: true,
      time: true,
      guests: true,
    });

    if (isFormValid) {
      submitForm(formData);
    }
  };

  return (
    <section
      id="booking-section"
      className="booking-section"
      aria-labelledby="booking-heading"
    >
      <div className="container">
        <div className="booking-wrapper">
          <h2 id="booking-heading">Reserve Your Table</h2>
          <p className="booking-subtitle">
            Fill out the details below to confirm your dining experience at Little Lemon.
          </p>

          <form onSubmit={handleSubmit} noValidate aria-label="Table Reservation Form">
            {/* Full Name */}
            <div className="form-group">
              <label htmlFor="full-name">Full Name *</label>
              <input
                type="text"
                id="full-name"
                name="fullName"
                placeholder="e.g., Maya Lin"
                value={formData.fullName}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-required="true"
                aria-invalid={Boolean(touched.fullName && errors.fullName)}
                required
              />
              {touched.fullName && errors.fullName && (
                <span className="error-msg" role="alert">
                  {errors.fullName}
                </span>
              )}
            </div>

            {/* Email */}
            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="e.g., maya@example.com"
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-required="true"
                aria-invalid={Boolean(touched.email && errors.email)}
                required
              />
              {touched.email && errors.email && (
                <span className="error-msg" role="alert">
                  {errors.email}
                </span>
              )}
            </div>

            {/* Date & Time Row */}
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="res-date">Choose Date *</label>
                <input
                  type="date"
                  id="res-date"
                  name="date"
                  min={today}
                  value={formData.date}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-required="true"
                  aria-invalid={Boolean(touched.date && errors.date)}
                  required
                />
                {touched.date && errors.date && (
                  <span className="error-msg" role="alert">
                    {errors.date}
                  </span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="res-time">Choose Time *</label>
                <select
                  id="res-time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-required="true"
                  required
                >
                  {availableTimes.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
                {touched.time && errors.time && (
                  <span className="error-msg" role="alert">
                    {errors.time}
                  </span>
                )}
              </div>
            </div>

            {/* Guests & Occasion Row */}
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="guests">Number of Guests (1–10) *</label>
                <input
                  type="number"
                  id="guests"
                  name="guests"
                  min="1"
                  max="10"
                  value={formData.guests}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-required="true"
                  aria-invalid={Boolean(touched.guests && errors.guests)}
                  required
                />
                {touched.guests && errors.guests && (
                  <span className="error-msg" role="alert">
                    {errors.guests}
                  </span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="occasion">Occasion</label>
                <select
                  id="occasion"
                  name="occasion"
                  value={formData.occasion}
                  onChange={handleChange}
                >
                  <option value="Birthday">Birthday</option>
                  <option value="Anniversary">Anniversary</option>
                  <option value="Business">Business Dinner</option>
                  <option value="Casual">Casual Dining</option>
                </select>
              </div>
            </div>

            {/* Seating Preference */}
            <fieldset className="form-group seating-fieldset">
              <legend>Seating Preference</legend>
              <div className="radio-group">
                <label htmlFor="seating-standard" className="radio-label">
                  <input
                    type="radio"
                    id="seating-standard"
                    name="seating"
                    value="Standard"
                    checked={formData.seating === "Standard"}
                    onChange={handleChange}
                  />
                  Indoor Dining Room
                </label>
                <label htmlFor="seating-patio" className="radio-label">
                  <input
                    type="radio"
                    id="seating-patio"
                    name="seating"
                    value="Outdoor Patio"
                    checked={formData.seating === "Outdoor Patio"}
                    onChange={handleChange}
                  />
                  Outdoor Patio
                </label>
              </div>
            </fieldset>

            <button
              type="submit"
              className="btn-submit"
              disabled={!isFormValid}
              aria-label="Make Your Reservation"
            >
              Make Your Reservation
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default BookingForm;
