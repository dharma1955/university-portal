import { useState } from "react";
import "./StudentPortal.css";
import Profile from "./Student/Profile";
import SubmitAssignment from "./Student/SubmitAssignment";
import ViewEvaluation from "./Student/ViewEvaluation";

function StudentPortal() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState("profile");

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };

  // 🔐 LOGIN SCREEN
if (!isLoggedIn) {
  return (
    <div className="student-login">

      {/* Floating Words */}
      <div className="floating-words">
        <span>Learn</span>
        <span>Create</span>
        <span>Achieve</span>
        <span>Submit</span>
        <span>Innovate</span>
        <span>Grow</span>
      </div>

      <div className="student-login-card">
        <h2>Student Portal Login</h2>
        <p className="login-subtext">
          Access Assignments & AI Evaluation
        </p>

        <form onSubmit={handleLogin}>
          <input type="text" placeholder="Roll Number" required />
          <input type="password" placeholder="Password" required />
          <button type="submit">Login</button>
        </form>
      </div>

    </div>
  );
}

  // 🎓 DASHBOARD
  return (
    <div className="student-dashboard">

      {/* Sidebar */}
      <div className="student-sidebar">
        <h3>Student Panel</h3>
        <ul>
          <li onClick={() => setActiveTab("profile")}>
            Profile
          </li>
          <li onClick={() => setActiveTab("submit")}>
            Submit Assignment
          </li>
          <li onClick={() => setActiveTab("view")}>
            View AI Evaluation
          </li>
          <li onClick={() => setIsLoggedIn(false)}>
            Logout
          </li>
        </ul>
      </div>

      {/* Content Area */}
      <div className="student-content">
        {activeTab === "profile" && <Profile />}
        {activeTab === "submit" && <SubmitAssignment />}
        {activeTab === "view" && <ViewEvaluation />}
      </div>

    </div>
  );
}

export default StudentPortal;