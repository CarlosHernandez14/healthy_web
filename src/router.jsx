import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './views/LoginPage';
import Dashboard from './views/Dashboard';
import PacientesList from './modules/pacientes/PacientesList';
import PacienteForm from './modules/pacientes/PacienteForm';
import CitasList from './modules/citas/CitasList';
import CitaForm from './modules/citas/CitaForm';
import NotasList from './modules/notas/NotasList';
import NotaForm from './modules/notas/NotaForm';
import Reportes from './modules/reportes/Reportes';
import AppShell from './ui/AppShell';

// Definir este componente fuera de la renderización para cumplir con las reglas de React 19/ESLint
function PrivateRoute({ children }) {
  const token = localStorage.getItem('access');
  return token ? <AppShell>{children}</AppShell> : <Navigate to="/login" replace />;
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

        <Route
          path="/citas"
          element={
            <PrivateRoute>
              <CitasList />
            </PrivateRoute>
          }
        />
        <Route
          path="/citas/nueva"
          element={
            <PrivateRoute>
              <CitaForm />
            </PrivateRoute>
          }
        />
        <Route
          path="/citas/:id/editar"
          element={
            <PrivateRoute>
              <CitaForm />
            </PrivateRoute>
          }
        />
        <Route
          path="/pacientes/:id/citas"
          element={
            <PrivateRoute>
              <CitasList />
            </PrivateRoute>
          }
        />

        <Route
          path="/notas"
          element={
            <PrivateRoute>
              <NotasList />
            </PrivateRoute>
          }
        />
        <Route
          path="/notas/nueva"
          element={
            <PrivateRoute>
              <NotaForm />
            </PrivateRoute>
          }
        />
        <Route
          path="/notas/:id/editar"
          element={
            <PrivateRoute>
              <NotaForm />
            </PrivateRoute>
          }
        />
        <Route
          path="/reportes"
          element={
            <PrivateRoute>
              <Reportes />
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
