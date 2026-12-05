import React from "react";

function Header({ onReset }) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a
          href="#top"
          className="logo"
          onClick={(e) => {
            e.preventDefault();
            onReset();
          }}
          aria-label="Little Lemon Home"
        >
          <span className="logo-icon" aria-hidden="true">🍋</span>
          <span className="logo-text">LITTLE LEMON</span>
        </a>
        <nav aria-label="Main Navigation">
          <ul className="nav-list">
            <li><a href="#top" onClick={onReset}>Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#menu">Menu</a></li>
            <li><a href="#booking-section" className="nav-cta">Reservations</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
