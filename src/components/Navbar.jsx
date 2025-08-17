import React, { useState } from "react";
import "./Navbar.css";
import flag from "../images/flag.jpg";
import logo3 from "../images/logo3.png";
import logo4 from "../images/logo4.png";
import logo0 from "../images/logo0.png";
import logo2 from "../images/logo2.png";

export default function Navbar() {
  const [fontSize, setFontSize] = useState(16);
  const [language, setLanguage] = useState("en");
  const [searchQuery, setSearchQuery] = useState("");

  // Font size functions
  const decreaseFont = () => setFontSize((prev) => Math.max(12, prev - 2));
  const resetFont = () => setFontSize(16);
  const increaseFont = () => setFontSize((prev) => Math.min(28, prev + 2));

  // Language toggle
  const toggleLanguage = () =>
    setLanguage((prev) => (prev === "en" ? "hi" : "en"));

  // Search
  const handleSearch = () => {
    alert(`Searching for: ${searchQuery}`);
    setSearchQuery("");
  };

  return (
    <div style={{ fontSize: `${fontSize}px` }}>
      {/* 🔹 Top Yellow Bar */}
      <div className="top-bar py-1 px-3 d-flex flex-wrap justify-content-between align-items-center">
        <div className="d-flex align-items-center">
          <img src={flag} alt="flag" className="me-2" height="20" />
          <span>
            {language === "en"
              ? "भारत सरकार | GOVERNMENT OF INDIA"
              : "Government of India | भारत सरकार"}
          </span>
        </div>
        <div className="d-flex align-items-center flex-wrap">
          <a href="#skip" className="me-3 small-link">
            {language === "en" ? "Skip to Main Content" : "मुख्य सामग्री पर जाएँ"}
          </a>
          <a href="#screen" className="me-3 small-link">
            {language === "en"
              ? "Screen Reader Access"
              : "स्क्रीन रीडर एक्सेस"}
          </a>

          {/* Font size buttons */}
          <button className="btn btn-sm btn-outline-dark me-1" onClick={decreaseFont}>
            A-
          </button>
          <button className="btn btn-sm btn-outline-dark me-1" onClick={resetFont}>
            A
          </button>
          <button className="btn btn-sm btn-outline-dark me-3" onClick={increaseFont}>
            A+
          </button>

          {/* Language Toggle */}
          <button className="btn btn-sm btn-outline-primary me-3" onClick={toggleLanguage}>
            {language === "en" ? "हिंदी" : "English"}
          </button>

          {/* Search */}
          <input
            type="text"
            placeholder={language === "en" ? "Search..." : "खोजें..."}
            className="me-1 search-box"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button className="btn btn-dark btn-sm" onClick={handleSearch}>
            {language === "en" ? "SEARCH" : "खोजें"}
          </button>
        </div>
      </div>

      {/* 🔹 Logo and Login */}
      <div className="logo-bar d-flex flex-wrap justify-content-between align-items-center px-3 py-2">
        <div className="d-flex align-items-center mb-2 mb-lg-0">
          <img src={logo0} alt="logo1" className="me-2" height="60" />
          <div>
            <h6 className="mb-0 fw-bold">आयुष मंत्रालय</h6>
            <span className="text-danger fw-bold">MINISTRY OF AYUSH</span>
          </div>
          <div
            className="mx-3 border-end border-2 d-none d-md-block"
            style={{ height: "50px" }}
          ></div>
          <img src={logo2} alt="logo2" className="me-2" height="60" />
        </div>

        <div className="text-center flex-grow-1 fw-bold mb-2 mb-lg-0">
          <h6 className="mb-0" style={{ fontSize: "18px", fontWeight: "bold" }}>
            केंद्रीय योग एवं प्राकृतिक चिकित्सा अनुसंधान परिषद
          </h6>
          <div style={{ fontSize: "15px", fontWeight: "bold" }}>
            CENTRAL COUNCIL FOR RESEARCH IN YOGA & NATUROPATHY
          </div>
          <div style={{ fontSize: "13px", fontWeight: "bold" }}>
            (आयुष मंत्रालय, भारत सरकार)
          </div>
          <div style={{ fontSize: "12px", fontWeight: "bold" }}>
            (Ministry of Ayush, Govt. of India)
          </div>
        </div>

        <div className="d-flex align-items-center">
          <img src={logo3} alt="logo3" className="me-3" height="50" />
          <img src={logo4} alt="logo4" className="me-3" height="50" />
          <button className="btn btn-danger btn-sm">LOGIN</button>
        </div>
      </div>

      {/* 🔹 Dark Blue Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-3">
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <a className="nav-link active" href="/">HOME</a>
            </li>
            <li className="nav-item dropdown">
              <a className="nav-link dropdown-toggle" href="/#" data-bs-toggle="dropdown">
                ABOUT US
              </a>
              <ul className="dropdown-menu">
                <li><a className="dropdown-item" href="/">Mission</a></li>
                <li><a className="dropdown-item" href="/">Vision</a></li>
              </ul>
            </li>
            <li className="nav-item"><a className="nav-link" href="/">OBJECTIVES</a></li>
            <li className="nav-item"><a className="nav-link" href="/">DOWNLOADS</a></li>
            <li className="nav-item"><a className="nav-link" href="/">NOTICE</a></li>
            <li className="nav-item"><a className="nav-link" href="/">CONFERENCE SCHEDULE</a></li>

            <li className="nav-item dropdown">
              <a className="nav-link dropdown-toggle" href="/#" data-bs-toggle="dropdown">
                ACTIVITIES
              </a>
              <ul className="dropdown-menu">
                <li><a className="dropdown-item" href="/">RTI</a></li>
                <li><a className="dropdown-item" href="/">Tender</a></li>
                <li><a className="dropdown-item" href="/">Vacancy</a></li>
                <li><a className="dropdown-item" href="/">Report</a></li>
              </ul>
            </li>

            <li className="nav-item dropdown">
              <a className="nav-link dropdown-toggle" href="/#" data-bs-toggle="dropdown">
                OTHER
              </a>
              <ul className="dropdown-menu">
                <li><a className="dropdown-item" href="/">Contact</a></li>
                <li><a className="dropdown-item" href="/">Gallery</a></li>
                <li><a className="dropdown-item" href="/">Help Desk</a></li>
              </ul>
            </li>
          </ul>
        </div>
      </nav>
    </div>
  );
}
