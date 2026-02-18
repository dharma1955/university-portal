import "./Navbar.css";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      
      {/* Left Section - Logo */}
      <div className="navbar-left">
        <img 
          src="/logo.png" 
          alt="University Logo" 
          className="navbar-logo"
        />
        <div className="navbar-title">
          <h2>M G University</h2>
          <span>Empowering Excellence</span>
        </div>
      </div>

      {/* Center Section - Menu */}
      <nav className="navbar-center">
        <ul>
          <li><Link to="/about">About Us</Link></li>
          <li><Link to="/">Admission ▼</Link></li>
          <li><Link to="/">Academics ▼</Link></li>
          <li><Link to="/research">Research ▼</Link></li>
          <li><Link to="/Student">Student Portal ▼</Link></li>
          <li><Link to="/Faculty">Faculty Portal▼</Link></li>
          <li><Link to="/Placements">Placements ▼</Link></li>
          <li><Link to="/">Examination</Link></li>
        </ul>
      </nav>

      {/* Right Section - Button */}
      <div className="navbar-right">
        <button className="apply-btn">APPLY NOW</button>
      </div>

    </header>
  );
}

export default Navbar;