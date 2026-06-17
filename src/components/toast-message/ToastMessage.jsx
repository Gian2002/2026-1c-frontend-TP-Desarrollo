import './ToastMessage.css';

export default function ToastMessage({
  message,
  variant = 'success',
  onClick,
}) {
  if (!message) return null;

  return (
    <div
      className={`toast-message toast-message--${variant}`}
      role="status"
      aria-live="polite"
      onClick={onClick}
      style={onClick ? { cursor: 'pointer' } : undefined}
    >
      {message}
    </div>
  );
}