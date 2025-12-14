import { Link } from 'react-router-dom';

export default function Dashboard() {
  return (
    <div style={{ maxWidth: 800, margin: '24px auto', padding: 24 }}>
      <h2>Panel Principal</h2>
      <p>Bienvenido al sistema web de HealtyApp.</p>

      <nav style={{ marginTop: 16, display: 'flex', gap: 12 }}>
        <Link to="/pacientes">Pacientes</Link>
        <Link to="/citas">Citas</Link>
        <Link to="/notas">Notas</Link>
      </nav>
    </div>
  );
}
