import './Header.css'
export default function Header({ experiments, active, onSelect, onHome }) {
  return (
    <header className="exp-header">
      <div className="exp-header-inner">
        <button className="home-btn" onClick={onHome}>🏠 Home</button>
        <nav className="exp-nav">
          {experiments.map(exp => (
            <button key={exp.id} className={`exp-nav-btn ${active === exp.id ? 'active' : ''}`} onClick={() => onSelect(exp.id)}>
              {exp.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  )
}
