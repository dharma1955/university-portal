import "./Courses.css";

function Courses() {

  const courses = [
    { title: "B.Tech ", link: "#" },
    { title: "Arts & Science (UG / PG)", link: "#" },
    { title: "Law Programmes", link: "#" },
    { title: "M.Tech", link: "#" },
    { title: "MBA", link: "#" },
    { title: "B.Tech – Lateral Entry", link: "#" },
  ];

  return (
    <section className="courses-section">
      <h2 className="courses-heading">Courses Offered</h2>

      <div className="courses-container">
        {courses.map((course, index) => (
          <a href={course.link} className="course-card" key={index}>
            <div className="course-content">
              <h3>
                {course.title} <span>Admissions 2026</span>
              </h3>
              <p className="apply-text">
                Apply Now <span className="arrow">→</span>
              </p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export default Courses;