import Icon from '../icon/Icon';

export default function NotificationBell({ count = 0, onClick, ariaLabel = 'Notificaciones' }) {
  const label =
    count > 0 ? `${ariaLabel}, ${count} sin leer` : `${ariaLabel}, sin novedades`;
  return (
    <button
      type="button"
      className="bell"
      onClick={onClick}
      aria-label={label}
      style={{ background: 'transparent', border: 0, padding: 0 }}
    >
      <Icon name="bell" size={22} />
      {count > 0 && (
        <span className="ct" aria-hidden="true">
          {count}
        </span>
      )}
    </button>
  );
}
