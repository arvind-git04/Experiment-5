import './Landing.css'
export default function Landing({ experiments, onSelect }) {
  return (
    <div className="landing-wrap">
      <div className="landing-card">
        <h1 className="land-exp-title">Experiment 5</h1>
        <div className="land-divider-top" />
        <div className="land-info">
          <p><strong>Name:</strong> Arvind Kumar Yadav</p>
          <p><strong>UID:</strong> 24BCY70086</p>
          <p><strong>Class:</strong> 24BCY-1 (B)</p>
          <p><strong>Subject:</strong> Full Stack - I</p>
        </div>
        <div className="land-divider" />
        <h2 className="land-list-title">Experiments List</h2>
        <ul className="land-links">
          {experiments.map(exp => (
            <li key={exp.id}>
              <button className="land-link" onClick={() => onSelect(exp.id)}>
                {exp.label} – {exp.title}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
