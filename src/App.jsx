import { Routes, Route } from 'react-router-dom';
import AppShell from './layouts/AppShell';
import { patientNav, demoPatientUser } from './config/nav';
import LandingPage from './pages/LandingPage';
import Home from './pages/Home';
import BuscarMedicos from './pages/BuscarMedicos';
import MisTurnos from './pages/MisTurnos';
import Notificaciones from './pages/Notificaciones';
import MiPerfil from './pages/MiPerfil';
import DetallePaciente from './pages/DetallePaciente';

export default function App() {
  return (
    <Routes>
      {/* Página pública / landing */}
      <Route index element={<LandingPage />} />

      {/* Portal del paciente */}
      <Route
        element={
          <AppShell
            nav={patientNav}
            role="Portal del paciente"
            user={demoPatientUser}
            notifCount={2}
          />
        }
      >
        <Route path="home" element={<Home />} />
        <Route path="buscar" element={<BuscarMedicos />} />
        <Route path="turnos" element={<MisTurnos />} />
        <Route path="notificaciones" element={<Notificaciones />} />
        <Route path="perfil" element={<MiPerfil />} />
      </Route>

      {/* Portal del médico */}
      <Route
        path="medico"
        element={
          <AppShell
            nav={patientNav}
            role="Portal del médico"
            user={demoPatientUser}
            notifCount={2}
          />
        }
      >
        <Route path="pacientes/:id" element={<DetallePaciente />} />
      </Route>
    </Routes>
  );
}