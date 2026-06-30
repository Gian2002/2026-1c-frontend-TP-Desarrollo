import { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import useNotificaciones from '../hooks/useNotificaciones';
import { useCarrito } from '../contexts/CarritoContext';

export default function AppShell({
  nav,
  role,
  brand,
  user,
  variant,
  onLogout,
  contentClassName = '',
}) {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const notificacionesHook = useNotificaciones({ rol: variant || 'paciente' });
  const { notificaciones } = notificacionesHook;
  const unreadCount = notificaciones.filter((n) => !n.leida).length;

  const carrito = useCarrito();
  const esPaciente = variant === 'paciente';

  const handleNotifClick = () => {
    navigate(`/${variant || 'paciente'}/notificaciones`);
  };

  const handleCartClick = () => {
    navigate('/paciente/buscar');
    if (carrito.count > 0) carrito.abrirRevision();
  };

  const handleLogout = () => {
    if (onLogout) onLogout();  // limpia el token y el contexto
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
          showCart={esPaciente}
          cartCount={carrito.count}
          onCartClick={handleCartClick}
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