import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './views/LoginPage';
import Dashboard from './views/Dashboard';
import PacientesList from './modules/pacientes/PacientesList';
import PacienteForm from './modules/pacientes/PacienteForm';
import CitasList from './modules/citas/CitasList';
import CitaForm from './modules/citas/CitaForm';
import PlanList from './modules/plan/PlanList';
import PlanForm from './modules/plan/PlanForm';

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

        {/* Citas */}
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
        {/* Citas filtradas por paciente */}
        <Route
          path="/pacientes/:id/citas"
          element={
            <PrivateRoute>
              <CitasList />
            </PrivateRoute>
          }
        />

        {/* Plan alimenticio (módulo especializado de Nutriólogo) */}
        <Route
          path="/plan"
          element={
            <PrivateRoute>
              <PlanList />
            </PrivateRoute>
          }
        />
        <Route
          path="/plan/nuevo"
          element={
            <PrivateRoute>
              <PlanForm />
            </PrivateRoute>
          }
        />
        <Route
          path="/plan/:id/editar"
          element={
            <PrivateRoute>
              <PlanForm />
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
