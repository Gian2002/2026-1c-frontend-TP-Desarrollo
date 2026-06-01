import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

export default function AppShell({
  nav,
  role,
  brand,
  user,
  notifCount,
  onNotifClick,
  contentClassName = '',
}) {
  return (
    <div className="sm-app">
      <Sidebar nav={nav} role={role} brand={brand} />
      <div className="sm-main">
        <Topbar user={user} notifCount={notifCount} onNotifClick={onNotifClick} />
        <main className={`sm-content ${contentClassName}`.trim()}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
