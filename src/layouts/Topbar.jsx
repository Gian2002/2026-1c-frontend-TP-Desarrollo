import { useState } from 'react';

import NotificationBell from '../components/notification-bell/NotificationBell';
import Avatar from '../components/avatar/Avatar';
import Button from '../components/button/Button';
import ConfirmModal from '../components/confirm-modal/confirmModal';

export default function Topbar({
  wordmark = 'Sweet Medical',
  user = { name: 'Usuario' },
  notifCount = 0,
  onNotifClick,
  onLogout,
}) {
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);

  function handleConfirmLogout() {
    setLogoutModalOpen(false);
    onLogout?.();
  }

  return (
    <>
      <header className="sm-top">
        <div className="wm">{wordmark}</div>

        <div className="sm-top__actions">
          <NotificationBell count={notifCount} onClick={onNotifClick} />

          <Avatar
            name={user.name}
            src={user.src}
            title={user.name}
            alt={user.name}
            bg={user.bg}
            fg={user.fg}
            size={40}
          />

          <Button
            variant="ghost"
            iconLeft="logOut"
            onClick={() => setLogoutModalOpen(true)}
            className="sm-top__logout"
          >
            Salir
          </Button>
        </div>
      </header>

      <ConfirmModal
        open={logoutModalOpen}
        title="Cerrar sesión"
        message="¿Estás seguro de que querés salir de tu sesión?"
        confirmLabel="Sí, cerrar sesión"
        cancelLabel="Volver"
        onConfirm={handleConfirmLogout}
        onClose={() => setLogoutModalOpen(false)}
      />
    </>
  );
}