const RAIL_COLOR = {
  covered: 'var(--sm-rail-covered)',
  partial: 'var(--sm-rail-partial)',
  out: 'var(--sm-rail-out)',
};

export default function Card({ as: Tag = 'div', rail, padding, className = '', style, children, ...rest }) {
  const railColor = rail && RAIL_COLOR[rail];
  const mergedStyle = {
    ...(padding !== undefined ? { padding } : null),
    ...(railColor ? { borderLeft: `4px solid ${railColor}` } : null),
    ...style,
  };
  return (
    <Tag className={`sm-card ${className}`.trim()} style={mergedStyle} {...rest}>
      {children}
    </Tag>
  );
}
