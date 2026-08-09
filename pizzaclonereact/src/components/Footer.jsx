import React from "react";

const Footer = () => {
  return (
    <footer className="bg-dark text-light pt-5 pb-3 mt-5">
      <div className="container">
        <div className="row">

          {/* Restaurant Info */}
          <div className="col-md-4 mb-4">
            <h4 className="text-warning">🍽️ Foodie Hub</h4>
            <p>
              Enjoy delicious food made with fresh ingredients. We serve
              quality meals with love and care.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 mb-4">
            <h5 className="text-warning">Quick Links</h5>
            <ul className="list-unstyled">
              <li>
                <a href="/" className="text-light text-decoration-none">
                  Home
                </a>
              </li>
              <li>
                <a href="/about" className="text-light text-decoration-none">
                  About
                </a>
              </li>
              <li>
                <a href="/menu" className="text-light text-decoration-none">
                  Menu
                </a>
              </li>
              <li>
                <a href="/contact" className="text-light text-decoration-none">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-md-4 mb-4">
            <h5 className="text-warning">Contact Us</h5>
            <p>📍 Gorakhpur, Uttar Pradesh</p>
            <p>📞 +91 98765 43210</p>
            <p>✉️ foodiehub@gmail.com</p>
          </div>

        </div>

        <hr className="border-secondary" />

        <div className="text-center">
          <p className="mb-0">
            © 2026 Foodie Hub. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;