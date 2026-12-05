import React from "react";

function Hero() {
  return (
    <section className="hero-section" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <div className="hero-content">
          <h1 id="hero-heading">Little Lemon</h1>
          <h2>Chicago</h2>
          <p>
            We are a family-owned Mediterranean restaurant, focused on
            traditional recipes served with a modern twist. Book your table
            online in seconds.
          </p>
          <a href="#booking-section" className="btn-primary">
            Reserve a Table
          </a>
        </div>
        <div className="hero-card" aria-hidden="true">
          <div className="hero-badge">
            <span>Fresh Mediterranean Cuisine</span>
            <strong>Open Daily • 5:00 PM – 11:00 PM</strong>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
