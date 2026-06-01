import Icon from '../icon/Icon';

export default function NotificationBell({ count = 0, onClick, ariaLabel = 'Notificaciones' }) {
  return (
    <button
      type="button"
      className="bell"
      onClick={onClick}
      aria-label={ariaLabel}
      style={{ background: 'transparent', border: 0, padding: 0 }}
    >
      <Icon name="bell" size={22} />
      {count > 0 && <span className="ct">{count}</span>}
    </button>
  );
}
