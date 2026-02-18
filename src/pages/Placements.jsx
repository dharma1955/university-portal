import "./Placements.css";

function Placements() {
  const years = [
    { year: "2026", image: "/2025.jpg" },
    { year: "2025", image: "/2025.jpg" },
    { year: "2024", image: "/2025.jpg" },
    { year: "2023", image: "/2025.jpg" }
  ];

  return (
    <div className="placements-container">
      <h1 className="placements-main-heading">
        Placement Achievements
      </h1>

      {years.map((item, index) => (
        <div key={index} className="placement-year-section">
          <h2 className="placement-year-heading">
            Placements {item.year}
          </h2>

          <div className="placement-card">
            <img
              src={item.image}
              alt={`Placements ${item.year}`}
              className="placement-img"
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default Placements;