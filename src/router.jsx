import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './views/LoginPage';
import Dashboard from './views/Dashboard';
import PacientesList from './modules/pacientes/PacientesList';
import PacienteForm from './modules/pacientes/PacienteForm';

// Definir este componente fuera de la renderización para cumplir con las reglas de React 19/ESLint
function PrivateRoute({ children }) {
  const token = localStorage.getItem('access');
  return token ? children : <Navigate to="/login" replace />;
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />

        <Route
          path="/pacientes"
          element={
            <PrivateRoute>
              <PacientesList />
            </PrivateRoute>
          }
        />

        <Route
          path="/pacientes/nuevo"
          element={
            <PrivateRoute>
              <PacienteForm />
            </PrivateRoute>
          }
        />

        <Route
          path="/pacientes/:id/editar"
          element={
            <PrivateRoute>
              <PacienteForm />
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
