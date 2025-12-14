import { Link } from 'react-router-dom';

export default function Dashboard() {
  return (
    <div style={{ maxWidth: 800, margin: '24px auto', padding: 24 }}>
      <h2>Panel Principal</h2>
      <p>Bienvenido al sistema web de HealtyApp.</p>

      <nav style={{ marginTop: 16, display: 'flex', gap: 12 }}>
        <Link to="/pacientes">Ir a Pacientes</Link>
        <Link to="/citas">Ir a Citas</Link>
        <Link to="/plan">Ir a Plan alimenticio</Link>
      </nav>
    </div>
  );
}
