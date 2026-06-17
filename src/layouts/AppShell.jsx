import { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import useNotificaciones from '../hooks/useNotificaciones';

export default function AppShell({
  nav,
  role,
  brand,
  user,
  variant,
  contentClassName = '',
}) {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const notificacionesHook = useNotificaciones({ rol: variant || 'paciente' });
  const { notificaciones } = notificacionesHook;
  const unreadCount = notificaciones.filter((n) => !n.leida).length;

  const handleNotifClick = () => {
    navigate(`/${variant || 'paciente'}/notificaciones`);
  };

  const handleLogout = () => {
    // Mock logout: volvés a la pantalla de login.
    // En una app real también limpiarías auth/token en storage o contexto.
    navigate('/login');
  };

  return (
    <div className="sm-app">
      <a href="#sm-main-content" className="sm-skip-link">
        Saltar al contenido principal
      </a>
      <Sidebar
        nav={nav}
        role={role}
        brand={brand}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="sm-main">
        <Topbar
          user={user}
          notifCount={unreadCount}
          onNotifClick={handleNotifClick}
          onLogout={handleLogout}
          onMenuClick={() => setSidebarOpen(true)}
        />
        <main
          id="sm-main-content"
          className={`sm-content ${contentClassName}`.trim()}
          tabIndex={-1}
        >
          <Outlet context={notificacionesHook} />
        </main>
      </div>
    </div>
  );
}
