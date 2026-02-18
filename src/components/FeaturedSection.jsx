import "./FeaturedSection.css";

function FeaturedSection() {
  const announcements = [
    "IliziAm 2026 Registration Open",
    "One Day National Level Technical Symposium",
    "DATANEX’26 Registration Open",
    "Visai 2026 Registration Open",
    "Online Winter Semester Registration",
    "Online Extended Registration"
  ];

  const circulars = [
    "New Working Hours",
    "Ph.D. Synopsis Submission",
    "Online Examination Procedures",
    "Exam FAQ",
    "WES Verification"
  ];

  return (
    <section className="featured">
      
      {/* Left - Announcements */}
      <div className="featured-left">
        <h2>Announcements</h2>
        <ul>
          {announcements.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>

      {/* Center - Highlight */}
      <div className="featured-center">
        <img src="/cis.png" alt="Campus Highlight" />
        <div className="highlight-text">
          <h3>Campus Innovation Summit 2026</h3>
          <p>Join us for a national level innovation and research summit hosted at Smart University.</p>
          <button>Read More</button>
        </div>
      </div>

      {/* Right - Circulars */}
      <div className="featured-right">
        <h2>Circular</h2>
        <ul>
          {circulars.map((item, index) => (
            <li key={index}>→ {item}</li>
          ))}
        </ul>
      </div>

    </section>
  );
}

export default FeaturedSection;