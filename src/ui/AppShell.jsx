import { NavLink, useNavigate } from 'react-router-dom';

export default function AppShell({ children }) {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem('access');
    localStorage.removeItem('refresh');
    navigate('/login', { replace: true });
  }

  return (
    <div className="app-shell">
      <header className="navbar">
        <div className="navbar-inner">
          <div className="brand">HealtyApp · Psicología</div>
          <nav className="nav-links">
            <NavLink to="/" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              Dashboard
            </NavLink>
            <NavLink to="/pacientes" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              Pacientes
            </NavLink>
            <NavLink to="/citas" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              Citas
            </NavLink>
            <NavLink to="/notas" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              Notas
            </NavLink>
            <NavLink to="/reportes" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              Reportes
            </NavLink>
          </nav>
          <div className="nav-spacer" />
          <button className="logout-btn" onClick={handleLogout}>
            Cerrar sesión
          </button>
        </div>
      </header>

      <main>{children}</main>
    </div>
  );
}
