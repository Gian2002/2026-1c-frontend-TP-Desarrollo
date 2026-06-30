import { Routes, Route } from 'react-router-dom';
import { SessionProvider } from './contexts/SessionContext';
import { CarritoProvider } from './contexts/CarritoContext';
import { ProtectedRoute } from './components/protected-route/ProtectedRoute'
import { useSession } from './contexts/SessionContext';

import AppShell from './layouts/AppShell';
import { patientNav, providerNav } from './config/nav';


import LandingPage from './pages/LandingPage';
import HomePaciente from './pages/HomePaciente';
import BuscarTurnosAsistente from './pages/BuscarTurnosAsistente';
import MisTurnos from './pages/MisTurnos';
import Notificaciones from './pages/Notificaciones';
import MiPerfil from './pages/MiPerfil';
import DetallePaciente from './pages/DetallePaciente';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import HomeMedico from './pages/HomeMedico';
import DisponibilidadYServicios from './pages/DisponibilidadYServicios';

function AppRoutes() {
  const { user, logout } = useSession();

    const userParaShell = user ? {
    name: user.nombre,
    bg: '#F3C6CD',
    fg: '#B0344A',
  } : null;
  
return (
    <Routes>
      <Route index element={<LandingPage />} />
      <Route path="login" element={<LoginPage />} />
      <Route path="registro" element={<RegisterPage />} />

      <Route path="paciente" element={
        <ProtectedRoute rolRequerido="paciente">
          <AppShell nav={patientNav} role="Portal del paciente" variant="paciente" user={userParaShell} onLogout={logout} />
        </ProtectedRoute>
      }>
        <Route path="home" element={<HomePaciente />} />
        <Route path="buscar" element={<BuscarTurnosAsistente />} />
        <Route path="turnos" element={<MisTurnos variant="paciente" />} />
        <Route path="notificaciones" element={<Notificaciones variant="paciente" />} />
        <Route path="perfil" element={<MiPerfil />} />
      </Route>

      <Route path="medico" element={
        <ProtectedRoute rolRequerido="medico">
          <AppShell nav={providerNav} role="Portal del médico" variant="medico" user={userParaShell} onLogout={logout} />
        </ProtectedRoute>
      }>
        <Route path="home" element={<HomeMedico />} />
        <Route path="turnos" element={<MisTurnos variant="medico" />} />
        <Route path="disponibilidad" element={<DisponibilidadYServicios />} />
        <Route path="pacientes/:id" element={<DetallePaciente />} />
        <Route path="notificaciones" element={<Notificaciones variant="medico" />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <SessionProvider>
      <CarritoProvider>
        <AppRoutes />
      </CarritoProvider>
    </SessionProvider>
  );
}