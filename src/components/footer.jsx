import "../styles/website.css";
import { Link } from "react-router-dom";
import React, { useState } from "react";

import NewsletterSignup from "./NewsletterSignup";
import NewsletterSignupEmbed from "./NewsletterSignupEmbed";

function Footer() {

  return (
    <footer className="footer">
      <div className="footer-content">
    <div className="left">
    </div>


    <div className="right">
  <a className="linktext" href="https://linkedin.com"
      target="_blank"
      rel="noopener noreferrer"
      >
    LinkedIn
  </a>
  <a className="linktext" href="https://github.com"
      target="_blank"
      rel="noopener noreferrer"
      >
    Github
  </a>

  <a className="footerlink" href="mailto:"
      target="_blank"
      rel="noopener noreferrer"
      >
    email@email.com
  </a>
    <Link to="/privacy-policy" className="footertext" >Privacy Policy</Link>
    <Link to="/accessibility-statement" className="footertext" >Accessibility Statement</Link>
    <Link to="/terms-and-conditions" className="footertext" >Terms & Conditions</Link>
    </div>
  </div>

  
  <div className="footer-bottom">© {new Date().getFullYear()} by CompanyName. Powered by{" "}<a href="https://www.duminimum.com" className="footerlink">DUMinimum</a></div>
        </footer>
  );
}

export default Footer;