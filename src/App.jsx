import { Routes, Route } from 'react-router-dom';
import AppShell from './layouts/AppShell';
import { patientNav, demoPatientUser } from './config/nav';
import LandingPage from './pages/LandingPage';
import Home from './pages/Home';
import BuscarMedicos from './pages/BuscarMedicos';
import MisTurnos from './pages/MisTurnos';
import Notificaciones from './pages/Notificaciones';
import MiPerfil from './pages/MiPerfil';

export default function App() {
  return (
    <Routes>
      {/* Página pública / landing */}
      <Route index element={<LandingPage />} />
      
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
        <Route index element={<Home />} />
        <Route path="buscar" element={<BuscarMedicos />} />
        <Route path="turnos" element={<MisTurnos />} />
        <Route path="notificaciones" element={<Notificaciones />} />
        <Route path="perfil" element={<MiPerfil />} />
        
      </Route>
    </Routes>
  );
}
