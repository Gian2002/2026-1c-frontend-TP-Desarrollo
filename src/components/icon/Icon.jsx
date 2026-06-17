// Inline Lucide glyph paths (stroke=currentColor). Single source of truth for icons.
const SM_ICON_PATHS = {
  home:        'm3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z|M9 22V12h6v10',
  grid:        'rect:3,3,7,7|rect:14,3,7,7|rect:14,14,7,7|rect:3,14,7,7',
  calendar:    'rect:3,4,18,18,2|M16 2v4|M8 2v4|M3 10h18',
  calendarCheck:'rect:3,4,18,18,2|M16 2v4|M8 2v4|M3 10h18|m9 16 2 2 4-4',
  search:      'circle:11,11,8|m21 21-4.3-4.3',
  bell:        'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9|M10.3 21a1.94 1.94 0 0 0 3.4 0',
  user:        'M19 21v-1a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v1|circle:12,7,4',
  users:       'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2|circle:9,7,4|M22 21v-2a4 4 0 0 0-3-3.87|M16 3.13a4 4 0 0 1 0 7.75',
  stethoscope: 'M11 2v2|M5 2v2|M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1|M8 15a6 6 0 0 0 6 6 6 6 0 0 0 6-6v-3|circle:20,10,2',
  pencil:      'M12 20h9|M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z',
  trash:       'M3 6h18|M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2|M10 11v6|M14 11v6',
  tag:         'M20.59 13.41 13.42 20.59a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z|circle:7,7,1.3',
  monitor:     'rect:2,3,20,14,2|M8 21h8|M12 17v4',
  mapPin:      'M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z|circle:12,10,3',
  shield:      'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
  shieldCheck: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z|m9 12 2 2 4-4',
  dollar:      'M12 2v20|M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',
  clock:       'circle:12,12,10|M12 6v6l4 2',
  check:       'M20 6 9 17l-5-5',
  checkCircle: 'circle:12,12,10|m9 12 2 2 4-4',
  xCircle:     'circle:12,12,10|m15 9-6 6|m9 9 6 6',
  x:           'M18 6 6 18|M6 6l12 12',
  plus:        'M5 12h14|M12 5v14',
  plusCircle:  'circle:12,12,10|M12 8v8|M8 12h8',
  info:        'circle:12,12,10|M12 16v-4|M12 8h.01',
  alert:       'm21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z|M12 9v4|M12 17h.01',
  chevronDown: 'm6 9 6 6 6-6',
  chevronRight:'m9 6 6 6-6 6',
  chevronLeft: 'm15 6-6 6 6 6',
  arrowRight:  'M5 12h14|M12 5l7 7-7 7',
  mail:        'rect:2,4,20,16,2|m22 7-10 5L2 7',
  phone:       'M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.18 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z',
  star:        'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z',
  sliders:     'M4 21v-7|M4 10V3|M12 21v-9|M12 8V3|M20 21v-5|M20 12V3|M1 14h6|M9 8h6|M17 16h6',
  headphones:  'M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5a9 9 0 0 1 18 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3',
  video:       'm22 8-6 4 6 4V8Z|rect:2,6,14,12,2',
  activity:    'M22 12h-4l-3 9L9 3l-3 9H2',
  barChart:    'M12 20V10|M18 20V4|M6 20v-4',
  heart:       'M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z',
  map:         'M14.5 4 9 6 3.5 4 3 4.2v15.5l6 -2 6 2 6-2V2.2L20.5 4 15 6m-.5-2v14m-6 -10v14',
  building:    'rect:4,2,16,20,2|M9 22v-4h6v4|M8 6h.01|M16 6h.01|M12 6h.01|M12 10h.01|M12 14h.01|M16 10h.01|M16 14h.01|M8 10h.01|M8 14h.01',
  fileText:    'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z|M14 2v6h6|M16 13H8|M16 17H8|M10 9H8',
  logOut:      'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4|M16 17l5-5-5-5|M21 12H9',
  filter:      'M22 3H2l8 9.46V19l4 2v-8.54L22 3z',
  more:        'circle:12,12,1|circle:19,12,1|circle:5,12,1',
  lock: 'rect:3,11,18,11,2|M7 11V7a5 5 0 0 1 10 0v4',
  eye: 'M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z|circle:12,12,3',
  eyeOff: 'M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94|M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19|m1 1-18-18',
  menu: 'M3 12h18|M3 6h18|M3 18h18',
};

export default function Icon({ name, size = 20, color = 'currentColor', strokeWidth = 2, fill = 'none', style, className }) {
  const spec = SM_ICON_PATHS[name];
  if (!spec) return null;
  const parts = spec.split('|');
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={style}
      className={className}
      aria-hidden="true"
    >
      {parts.map((p, i) => {
        if (p.startsWith('circle:')) {
          const [cx, cy, r] = p.slice(7).split(',');
          return <circle key={i} cx={cx} cy={cy} r={r} fill={fill === 'solid' ? color : 'none'} />;
        }
        if (p.startsWith('rect:')) {
          const [x, y, w, h, rx] = p.slice(5).split(',');
          return <rect key={i} x={x} y={y} width={w} height={h} rx={rx || 0} />;
        }
        return <path key={i} d={p} fill={fill === 'solid' ? color : 'none'} />;
      })}
    </svg>
  );
}

export { SM_ICON_PATHS };
