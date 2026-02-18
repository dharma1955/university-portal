import "./Profile.css";

function Profile() {
  return (
    <div className="profile-wrapper">
      <div className="profile-card">
        <img src="/facult.jpg" alt="Faculty" />

        <div className="profile-details">
          <h2>Dr. Rajesh Kumar</h2>
          <p><strong>Faculty ID:</strong> MG1023</p>
          <p><strong>Phone:</strong> +91 9876543210</p>
          <p><strong>Qualification:</strong> Ph.D in Computer Science</p>
          <p><strong>Date Joined:</strong> 15 Aug 2018</p>
          <p><strong>Date Of Birth:</strong> 1 may 1971</p>
          

        </div>
      </div>
    </div>
  );
}

export default Profile;