function getInitials(name = '') {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  const filtered = parts.filter((w) => {
    const clean = w.replace(/\.$/, '').toLowerCase();
    return !/^(dr|dra|sr|sra|ing|lic)$/.test(clean);
  });

  const source = filtered.length >= 2 ? filtered : parts;

  if (source.length === 0) return '';
  if (source.length === 1) return source[0][0].toUpperCase();

  return `${source[0][0]}${source[source.length - 1][0]}`.toUpperCase();
}

export default function Avatar({
  name = '',
  src,
  alt,
  title,
  size = 40,
  bg = '#F3C6CD',
  fg = '#B0344A',
  className = '',
  style,
}) {
  const dimensions = { width: size, height: size, ...style };

  if (src) {
    return (
      <div className={`sm-avatar ${className}`.trim()} style={dimensions} title={title || name}>
        <img src={src} alt={alt || name} title={title || name} />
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
      title={title || name}
    >
      {getInitials(name)}
    </div>
  );
}
