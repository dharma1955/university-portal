import "./Research.css";

function Research() {
  const researchData = [
    {
      title: "AI Based Traffic Optimization System",
      description:
        "This research focuses on developing an intelligent traffic control system using AI algorithms such as LSTM and Reinforcement Learning to optimize traffic flow in urban cities.",
      image:
        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d"
    },
    {
      title: "Smart Agriculture Monitoring",
      description:
        "A smart IoT-based agricultural monitoring system that helps farmers monitor soil health, crop conditions, and automate irrigation using predictive analytics.",
      image:
        "https://images.unsplash.com/photo-1501004318641-b39e6451bec6"
    },
    {
      title: "Cyber Security Threat Detection",
      description:
        "Research on AI-driven cybersecurity systems to detect phishing, malware, and intrusion attempts using deep learning models.",
      image:
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b"
    }
  ];

  return (
    <div className="research-container">
      <h1 className="research-heading">
        Researches Done in M G College
      </h1>

      {researchData.map((item, index) => (
        <div key={index} className="research-card">
          <div className="research-image">
            <img src={item.image} alt={item.title} />
          </div>

          <div className="research-content">
            <h2>{item.title}</h2>
            <p>{item.description}</p>
            <button>Read More</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Research;