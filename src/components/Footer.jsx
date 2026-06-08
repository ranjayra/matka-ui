import React from "react";
import "./Footer.css";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaWhatsapp,
  FaArrowUp,
  FaComments,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      {/* Left Side */}
      <div className="footer-top">
        <div className="footer-left">
          <img
            src="https://via.placeholder.com/120x80"
            alt="logo"
            className="logo"
          />

          <h2>Contact Us</h2>

          <p>WhatsApp Us: +91 9172053246</p>
          <p>Email: admin@matkax.com</p>

          <h2>Useful Links</h2>

          <div className="links">
            <a href="/">Jodi Chart List</a>
            <a href="/">Panel Chart List</a>
            <a href="/">How To Play</a>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="disclaimer">
          Disclaimer: Purchase of online lottery using this website is
          prohibited in the territories where lotteries are banned. Playing
          online matka below 18 years is not acceptable. Call us on the given
          phone number to make a complaint.
        </div>
      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <p>© Copyrights 2024 Matka .All Right Reserved.</p>

        <div className="social-icons">
          <div className="icon">
            <FaFacebookF />
          </div>

          <div className="icon">
            <FaTwitter />
          </div>

          <div className="icon">
            <FaInstagram />
          </div>

          <div className="icon">
            <FaYoutube />
          </div>
        </div>
      </div>

      {/* Floating Buttons */}
      <div className="chat-btn">
        <FaComments />
      </div>

      <div className="whatsapp-btn">
        <FaWhatsapp />
      </div>

      <div className="top-btn">
        <FaArrowUp />
      </div>
    </footer>
  );
};

export default Footer;