import React from "react";

function Footer() {
  return (
    <footer className="site-footer" id="about">
      <div className="container footer-grid">
        <div>
          <h3>🍋 Little Lemon</h3>
          <p>Authentic Mediterranean dishes crafted daily in the heart of Chicago.</p>
        </div>
        <div>
          <h4>Hours</h4>
          <p>Mon – Fri: 5:00 PM – 10:00 PM</p>
          <p>Sat – Sun: 4:00 PM – 11:00 PM</p>
        </div>
        <div>
          <h4>Contact</h4>
          <p>123 Citrus Ave, Chicago, IL</p>
          <p>(312) 555-0194</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Little Lemon Restaurant. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
