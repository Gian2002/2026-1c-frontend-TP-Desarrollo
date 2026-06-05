import Icon from '../icon/Icon';

const VARIANT_CLASS = {
  primary: 'sm-btn-pri',
  secondary: 'sm-btn-sec',
  ghost: 'sm-btn-ghost',
  danger: 'sm-btn-danger',
  success: 'sm-btn-success',
};

export default function Button({
  variant = 'primary',
  iconLeft,
  iconRight,
  iconSize = 16,
  type = 'button',
  disabled = false,
  onClick,
  className = '',
  children,
  ...rest
}) {
  const variantClass = VARIANT_CLASS[variant] || VARIANT_CLASS.primary;
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`sm-btn ${variantClass} ${className}`.trim()}
      {...rest}
    >
      {iconLeft && <Icon name={iconLeft} size={iconSize} />}
      {children}
      {iconRight && <Icon name={iconRight} size={iconSize} />}
    </button>
  );
}
