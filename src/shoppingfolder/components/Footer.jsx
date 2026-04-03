import React from "react";

import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">

      {/* Brand + Description */}
      <div className="footer-content">
        <h2>Shop on Hands</h2>
        <p>Discover the latest trends in fashion for everyone.</p>
      </div>

      {/* Social Icons */}
      <div className="footer-social">
        <FaFacebook />
        <FaInstagram />
        <FaTwitter />
      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <p>© 2026 Shop on Hands. All rights reserved.</p>
      </div>

    </footer>
  );
};

export default Footer;