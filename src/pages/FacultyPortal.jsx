import "./FacultyPortal.css";
import { useState } from "react";
import Profile from "./faculty/Profile";
import MarkAttendance from "./faculty/MarkAttendance";




function FacultyPortal() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState("profile");

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };

if (!isLoggedIn) {
  return (
    <div className="faculty-login">

      {/* Floating Words */}
      <div className="floating-words">
        <span>Empower</span>
        <span>Inspire</span>
        <span>Educate</span>
        <span>Lead</span>
        <span>Mentor</span>
        <span>Guide</span>
      </div>

      <div className="login-card">
        <h2>Faculty Portal Login</h2>
        <p className="login-subtext">
          Strengthening Faculty & Student Relations
        </p>

        <form onSubmit={handleLogin}>
          <input type="text" placeholder="Faculty ID" required />
          <input type="password" placeholder="Password" required />
          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}

  return (
    <div className="faculty-dashboard">
     {/* Sidebar Navigation */}
    <div className="sidebar">
  <h3>Faculty Panel</h3>
  <ul>
    <li onClick={() => setActiveTab("profile")}>Profile</li>
    <li onClick={() => setActiveTab("mark")}>Mark Attendance</li>
  
  </ul>
</div>
      {/* Content Area */}
      <div className="dashboard-content">
       {activeTab === "profile" && <Profile />}
       {activeTab === "mark" && <MarkAttendance />}
       {activeTab === "view" && <ViewRecords />}
       {activeTab === "report" && <GenerateReport />}
      </div>

    </div>
  );
}




export default FacultyPortal;