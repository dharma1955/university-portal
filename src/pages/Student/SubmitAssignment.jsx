import { useState } from "react";
import "./SubmitAssignment.css";

function SubmitAssignment() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];

    if (!selectedFile) return;

    const allowedTypes = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ];

    if (!allowedTypes.includes(selectedFile.type)) {
      alert("Only PDF and DOCX files are allowed");
      return;
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      alert("File size must be less than 10MB");
      return;
    }

    setFile(selectedFile);
  };

  const handleSubmit = () => {
    if (!file) {
      alert("Please upload assignment file");
      return;
    }

    setLoading(true);

    // Later: send to Spring Boot backend
    setTimeout(() => {
      alert("Assignment submitted successfully!");
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="submit-wrapper">
      <h2>Submit Assignment</h2>

      <div className="submit-card">
        <input type="text" placeholder="Student Name" />
        <input type="text" placeholder="Roll Number" />

        <select>
          <option>Select Course</option>
          <option>B.Tech CSE</option>
          <option>MBA</option>
        </select>

        <select>
          <option>Select Subject</option>
          <option>Data Structures</option>
          <option>Machine Learning</option>
        </select>

        <select>
          <option>Select Assignment</option>
          <option>Assignment 1</option>
          <option>Assignment 2</option>
        </select>

        <input type="file" onChange={handleFileChange} />

        {file && <p className="file-name">Uploaded: {file.name}</p>}

        <button onClick={handleSubmit} disabled={loading}>
          {loading ? "Submitting..." : "Submit Assignment"}
        </button>
      </div>
    </div>
  );
}

export default SubmitAssignment;