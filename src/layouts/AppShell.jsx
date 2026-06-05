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
  const notificacionesHook = useNotificaciones({ rol: variant || 'paciente' });
  const { notificaciones } = notificacionesHook;
  const unreadCount = notificaciones.filter((n) => !n.leida).length;

  const handleNotifClick = () => {
    navigate(`/${variant || 'paciente'}/notificaciones`);
  };

  return (
    <div className="sm-app">
      <Sidebar nav={nav} role={role} brand={brand} />
      <div className="sm-main">
        <Topbar user={user} notifCount={unreadCount} onNotifClick={handleNotifClick} />
        <main className={`sm-content ${contentClassName}`.trim()}>
          <Outlet context={notificacionesHook} />
        </main>
      </div>
    </div>
  );
}
