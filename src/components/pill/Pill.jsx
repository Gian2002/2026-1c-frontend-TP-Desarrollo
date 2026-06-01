import Icon from '../icon/Icon';

export default function Pill({ variant = 'success', icon, iconSize = 14, children, className = '' }) {
  return (
    <span className={`sm-pill sm-pill-${variant} ${className}`.trim()}>
      {icon && <Icon name={icon} size={iconSize} />}
      {children}
    </span>
  );
}
