function getInitials(name = '') {
  return name
    .split(' ')
    .filter((w) => /[A-Za-zÁ-ú]/.test(w[0] || ''))
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

export default function Avatar({
  name = '',
  src,
  alt,
  size = 40,
  bg = '#F3C6CD',
  fg = '#B0344A',
  className = '',
  style,
}) {
  const dimensions = { width: size, height: size, ...style };

  if (src) {
    return (
      <div className={`sm-avatar ${className}`.trim()} style={dimensions}>
        <img src={src} alt={alt || name} />
      </div>
    );
  }

  return (
    <div
      className={`sm-avatar ${className}`.trim()}
      style={{
        ...dimensions,
        background: bg,
        color: fg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 700,
        fontSize: size * 0.36,
      }}
    >
      {getInitials(name)}
    </div>
  );
}
