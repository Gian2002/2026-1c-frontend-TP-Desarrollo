import { useState } from 'react';

import NotificationBell from '../components/notification-bell/NotificationBell';
import CartButton from '../components/cart-button/CartButton';
import Avatar from '../components/avatar/Avatar';
import Button from '../components/button/Button';
import Icon from '../components/icon/Icon';
import ConfirmModal from '../components/modals/confirm-modal/ConfirmModal';

export default function Topbar({
  wordmark = 'Sweet Medical',
  user = { name: 'Usuario' },
  notifCount = 0,
  onNotifClick,
  showCart = false,
  cartCount = 0,
  onCartClick,
  onLogout,
  onMenuClick,
}) {
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);

  function handleConfirmLogout() {
    setLogoutModalOpen(false);
    onLogout?.();
  }

  return (
    <>
      <header className="sm-top">
        <div className="sm-top__left">
          <button
            type="button"
            className="sm-top__menu"
            onClick={onMenuClick}
            aria-label="Abrir menú"
          >
            <Icon name="menu" size={22} />
          </button>
          <div className="wm">{wordmark}</div>
        </div>

        <div className="sm-top__actions">
          {showCart && <CartButton count={cartCount} onClick={onCartClick} />}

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
            <span className="sm-top__logout-label">Salir</span>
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