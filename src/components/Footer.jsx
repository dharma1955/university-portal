import "./Footer.css";
import { useEffect, useState } from "react";
import {
  FaLinkedin,
  FaInstagram,
  FaTwitter,
  FaFacebook,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt
} from "react-icons/fa";

function Footer() {
  const [totalVisitors, setTotalVisitors] = useState(0);
  const [todayVisitors, setTodayVisitors] = useState(0);

  useEffect(() => {
    const today = new Date().toDateString();

    // Get stored values
    let storedTotal = localStorage.getItem("totalVisitors");
    let storedToday = localStorage.getItem("todayVisitors");
    let storedDate = localStorage.getItem("lastVisitDate");

    // Initialize if first time
    if (!storedTotal) {
      storedTotal = 1000; // starting base number
    }

    if (storedDate !== today) {
      // New day → reset today count
      storedToday = 0;
      localStorage.setItem("lastVisitDate", today);
    }

    storedTotal = parseInt(storedTotal) + 1;
    storedToday = parseInt(storedToday || 0) + 1;

    // Save updated values
    localStorage.setItem("totalVisitors", storedTotal);
    localStorage.setItem("todayVisitors", storedToday);

    setTotalVisitors(storedTotal);
    setTodayVisitors(storedToday);
  }, []);

  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-col">
          <h2 className="footer-logo">M G University</h2>
          <p>
            Empowering excellence in education, research, and innovation.
            Building leaders for tomorrow’s world.
          </p>
        </div>

        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul>
            <li>About Us</li>
            <li>Admissions</li>
            <li>Academics</li>
            <li>Research</li>
            <li>Placements</li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Contact Us</h3>
          <p><FaMapMarkerAlt /> Chennai, Tamil Nadu, India</p>
          <p><FaPhoneAlt /> +91 70639 61398</p>
          <p><FaEnvelope /> info@mguniversity.edu</p>
        </div>

        <div className="footer-col">
          <h3>Follow Us</h3>
          <div className="social-icons">
            <a href="https://www.facebook.com/veltechuniversityofficial" target="_blank" rel="noopener noreferrer">
              <FaFacebook />
            </a>
            <a href="https://www.instagram.com/veltechuniversityofficial" target="_blank" rel="noopener noreferrer">
              <FaInstagram />
            </a>
            <a href="https://x.com/veltechofficial" target="_blank" rel="noopener noreferrer">
              <FaTwitter />
            </a>
            <a href="https://www.linkedin.com/in/l-dharma-rao/" target="_blank" rel="noopener noreferrer">
              <FaLinkedin />
            </a>
          </div>

          {/* Dynamic Visitor Counter */}
          <div className="visitor-counter">
            <div className="visitor-item">
              👁 Total Visitors:{" "}
              <span>{totalVisitors.toLocaleString()}</span>
            </div>
            <div className="visitor-item">
              👁 Today's Visitors:{" "}
              <span>{todayVisitors.toLocaleString()}</span>
            </div>
          </div>

        </div>

      </div>

      <div className="footer-bottom">
        © 2026 M G University. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;