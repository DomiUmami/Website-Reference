import React, { useState, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import "../styles/website.css";

//import "../styles/mobile.css";


function Header() {
  
  const [mobileOpen, setIsMobileOpen] = useState(false);

  const toggleMobile = () => {
    setIsMobileOpen(!mobileOpen);
  };

useEffect(() => {
  document.body.style.overflow = mobileOpen ? "hidden" : "";
}, [mobileOpen]);
  

  const location = useLocation();
  const routeTitles = {
   //Currently empty
  };

  // Default fallback if path doesn’t match
  const headerName = routeTitles[location.pathname] || "Home" /*This will change when more pages are set up*/;


const goHome = () => {
    // External link (different domain)
    window.location.href = "https://duminimum.vercel.app/";
  };

  return (
       <header className="header">
          <Link to="/" className="compname" >Rooted Intelligence</Link>

        <button 
          className={`mobilemenu ${mobileOpen ? "open" : ""}`}
            onClick={toggleMobile}
            >
          <span></span>
          <span></span>
          <span></span>
        </button>

     <nav className={`nav ${mobileOpen ? "open" : ""}`}>
          <Link to="/" className={location.pathname === "/" ? "active" : "links"} >Home</Link>
          <Link to="/services" className={location.pathname === "/services" ? "active" : "links"} >Services</Link>
          <Link to="/about-us" className={location.pathname === "/about-us" ? "active" : "links"} >About Us</Link>
          <Link to="/blog" className={location.pathname === "/blog" ? "active" : "links"} >Blog</Link>
      </nav>
    </header>
  );
}

export default Header;