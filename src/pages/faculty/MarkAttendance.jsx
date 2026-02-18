import { useState } from "react";
import "./MarkAttendance.css";

function MarkAttendance() {
  const [students, setStudents] = useState([
    { id: 1, name: "Dharma", status: true },
    { id: 2, name: "Vivek", status: true },
    { id: 3, name: "lakshmikanth", status: true },
    { id: 4, name: "Mythri", status: true },
    { id: 5, name: "Yugendra", status: true },
  ]);


  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  const toggleStatus = (id) => {
    setStudents((prevStudents) =>
      prevStudents.map((student) =>
        student.id === id
          ? { ...student, status: !student.status }
          : student
      )
    );
  };

  const markAllPresent = () => {
    setStudents((prevStudents) =>
      prevStudents.map((student) => ({
        ...student,
        status: true,
      }))
    );
  };

  const markAllAbsent = () => {
    setStudents((prevStudents) =>
      prevStudents.map((student) => ({
        ...student,
        status: false,
      }))
    );
  };

  const handleSave = () => {
    setMessage("Attendance Saved Successfully ✅");
    setTimeout(() => setMessage(""), 3000);
  };

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="attendance-wrapper">
      <h2>Mark Attendance</h2>

      {/* Controls */}
      <div className="attendance-controls">
        <select>
          <option>Select Class</option>
          <option>B.Tech CSE</option>
          <option>MBA</option>
        </select>

        <select>
          <option>Select Subject</option>
          <option>Data Structures</option>
          <option>Operating Systems</option>
        </select>

        <select>
          <option>Select Section</option>
          <option>Section A</option>
          <option>Section B</option>
        </select>

        <input type="date" />
      </div>

      {/* Search + Bulk Buttons */}
      <div className="attendance-actions">
        <input
          type="text"
          placeholder="Search Student..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="bulk-buttons">
          <button
            className="mark-present-btn"
            onClick={markAllPresent}
          >
            Mark All Present
          </button>

          <button
            className="mark-absent-btn"
            onClick={markAllAbsent}
          >
            Mark All Absent
          </button>
        </div>
      </div>

      {/* Table */}
      <table className="attendance-table">
        <thead>
          <tr>
            <th>Roll No</th>
            <th>Student Name</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {filteredStudents.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>
                <button
                  className={
                    student.status
                      ? "present-btn"
                      : "absent-btn"
                  }
                  onClick={() => toggleStatus(student.id)}
                >
                  {student.status ? "Present" : "Absent"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button className="save-btn" onClick={handleSave}>
        Save Attendance
      </button>

      {message && (
        <p className="success-msg">{message}</p>
      )}
    </div>
  );
}

export default MarkAttendance;