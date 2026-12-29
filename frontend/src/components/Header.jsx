import { Link, NavLink } from 'react-router-dom'

function Header() {
  return (
    <header className="site-header">
      <div className="wrap">
        <Link to="/" className="brand">Doctor AI</Link>
        <nav aria-label="Main">
          <NavLink to="/diagnose">Diagnosis Tool</NavLink>
          <NavLink to="/dashboard">Dashboard</NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Header
