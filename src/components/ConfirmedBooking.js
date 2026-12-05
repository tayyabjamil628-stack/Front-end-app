import React from "react";

function ConfirmedBooking({ bookingDetails, onReset }) {
  return (
    <section
      className="booking-section"
      aria-labelledby="confirmation-heading"
      role="status"
    >
      <div className="container">
        <div className="confirmation-card">
          <div className="check-badge" aria-hidden="true">✓</div>
          <h2 id="confirmation-heading">Booking Confirmed!</h2>
          <p>
            Thank you, <strong>{bookingDetails.fullName}</strong>. Your table at
            Little Lemon has been reserved. A confirmation email has been sent to{" "}
            <strong>{bookingDetails.email}</strong>.
          </p>

          <dl className="summary-list">
            <div>
              <dt>Date</dt>
              <dd>{bookingDetails.date}</dd>
            </div>
            <div>
              <dt>Time</dt>
              <dd>{bookingDetails.time}</dd>
            </div>
            <div>
              <dt>Guests</dt>
              <dd>{bookingDetails.guests} {Number(bookingDetails.guests) === 1 ? "Guest" : "Guests"}</dd>
            </div>
            <div>
              <dt>Occasion</dt>
              <dd>{bookingDetails.occasion}</dd>
            </div>
            <div>
              <dt>Seating</dt>
              <dd>{bookingDetails.seating}</dd>
            </div>
          </dl>

          <button
            type="button"
            className="btn-primary"
            onClick={onReset}
            aria-label="Make Another Reservation"
          >
            Make Another Reservation
          </button>
        </div>
      </div>
    </section>
  );
}

export default ConfirmedBooking;
