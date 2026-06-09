import { Routes, Route } from 'react-router-dom';

import AppShell from './layouts/AppShell';
import {
  patientNav,
  providerNav,
  demoPatientUser,
  demoProviderUser,
} from './config/nav';

import LandingPage from './pages/LandingPage';
import Home from './pages/Home';
import BuscarTurnosAsistente from './pages/BuscarTurnosAsistente';
import MisTurnos from './pages/MisTurnos';
import Notificaciones from './pages/Notificaciones';
import MiPerfil from './pages/MiPerfil';
import DetallePaciente from './pages/DetallePaciente';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Placeholder from './pages/Placeholder';
import HomeMedico from './pages/HomeMedico';
import DisponibilidadYServicios from './pages/DisponibilidadYServicios';

export default function App() {
  return (
    <Routes>
      {/* Página pública / landing */}
      <Route index element={<LandingPage />} />

      {/* Página pública / login */}
      <Route path="login" element={<LoginPage />} />

      {/* Página pública / register */}
      <Route path="registro" element={<RegisterPage />} />

      {/* Portal del paciente */}
      <Route
        path="paciente"
        element={
          <AppShell
            nav={patientNav}
            role="Portal del paciente"
            user={demoPatientUser}
            variant="paciente"
          />
        }
      >
        <Route path="home" element={<Home />} />
        <Route path="buscar" element={<BuscarTurnosAsistente />} />
        <Route path="turnos" element={<MisTurnos variant="paciente" />} />
        <Route path="notificaciones" element={<Notificaciones variant="paciente" />} />
        <Route path="perfil" element={<MiPerfil />} />
      </Route>

      {/* Portal del médico */}
      <Route
        path="medico"
        element={
          <AppShell
            nav={providerNav}
            role="Portal del médico"
            user={demoProviderUser}
            variant="medico"
          />
        }
      >
        <Route path="home" element={<HomeMedico />} />
        <Route path="turnos" element={<MisTurnos variant="medico" />} />
        <Route path="/medico/disponibilidad" element={<DisponibilidadYServicios />} />
        {/* <Route path="pacientes" element={<Pacientes />} /> */}
        <Route path="pacientes/:id" element={<DetallePaciente />} />
        <Route path="notificaciones" element={<Notificaciones variant="medico" />} />
        <Route path="perfil" element={<MiPerfil />} />
      </Route>
    </Routes>
  );
}