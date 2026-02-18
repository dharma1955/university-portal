import "./Profile.css";

function Profile() {
  return (
    <div className="student-profile-container">

      <div className="student-profile-card">

        <div className="student-profile-left">
          <img
            src="https://via.placeholder.com/150"
            alt="Student"
            className="student-profile-img"
          />
          <h2>Rahul Sharma</h2>
          <p className="student-id">Roll No: CSE2023001</p>
        </div>

        <div className="student-profile-right">

          <div className="student-info-row">
            <span>Course:</span>
            <span>B.Tech Computer Science</span>
          </div>

          <div className="student-info-row">
            <span>Year:</span>
            <span>3rd Year</span>
          </div>

          <div className="student-info-row">
            <span>Email:</span>
            <span>rahul@university.edu</span>
          </div>

          <div className="student-info-row">
            <span>Phone:</span>
            <span>+91 98765 43210</span>
          </div>

          <div className="student-info-row">
            <span>Admission Year:</span>
            <span>2023</span>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Profile;