import "./ViewEvaluation.css";

function ViewEvaluation() {

  // Mock evaluation data (later from backend)
  const evaluation = {
    grammar: 8.5,
    originality: 7.8,
    relevance: 9.2,
    structure: 8.1,
    grade: "A",
    feedback:
      "Excellent understanding of the topic. Minor improvements required in grammar and referencing.",
    suggestions: [
      "Improve introduction clarity",
      "Add more citations",
      "Correct minor punctuation errors"
    ]
  };

  return (
    <div className="evaluation-wrapper">
      <h2>AI Evaluation Result</h2>

      <div className="evaluation-card">

        <div className="score-grid">
          <ScoreCard title="Grammar" score={evaluation.grammar} />
          <ScoreCard title="Originality" score={evaluation.originality} />
          <ScoreCard title="Relevance" score={evaluation.relevance} />
          <ScoreCard title="Structure" score={evaluation.structure} />
        </div>

        <h3>Overall Grade: {evaluation.grade}</h3>

        <p className="feedback">{evaluation.feedback}</p>

        <ul>
          {evaluation.suggestions.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>

      </div>
    </div>
  );
}

function ScoreCard({ title, score }) {
  return (
    <div className="score-card">
      <h4>{title}</h4>
      <div className="progress-bar">
        <div
          className="progress"
          style={{ width: `${score * 10}%` }}
        ></div>
      </div>
      <p>{score}/10</p>
    </div>
  );
}

export default ViewEvaluation;