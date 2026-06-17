import Icon from '../icon/Icon';

export default function IconCircle({ icon, size = 44, iconSize, className = '', style }) {
  const innerSize = iconSize ?? Math.round(size * 0.48);
  return (
    <span
      className={`sm-icirc ${className}`.trim()}
      style={{ width: size, height: size, ...style }}
    >
      <Icon name={icon} size={innerSize} />
    </span>
  );
}
