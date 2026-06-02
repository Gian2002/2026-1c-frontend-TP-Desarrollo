// Configuraciones de navegación por persona.
// Cada item: { id, label, icon (nombre del Icon), to (ruta), count? (badge), end? }

export const patientNav = [
  { id: 'home',          label: 'Inicio',          icon: 'home',          to: '/home' },
  { id: 'buscar',        label: 'Buscar médicos',  icon: 'search',        to: '/buscar' },
  { id: 'turnos',        label: 'Mis turnos',      icon: 'calendarCheck', to: '/turnos' },
  { id: 'notificaciones',label: 'Notificaciones',  icon: 'bell',          to: '/notificaciones', count: 2 },
  { id: 'perfil',        label: 'Mi perfil',       icon: 'user',          to: '/perfil' },
];

export const providerNav = [
  { id: 'home',          label: 'Inicio',           icon: 'home',          to: '/home' },
  { id: 'disponibilidad',label: 'Disponibilidad',   icon: 'calendar',      to: '/disponibilidad' },
  { id: 'pacientes',     label: 'Pacientes',        icon: 'users',         to: '/pacientes' },
  { id: 'notificaciones',label: 'Notificaciones',   icon: 'bell',          to: '/notificaciones' },
  { id: 'perfil',        label: 'Mi perfil',        icon: 'stethoscope',   to: '/perfil' },
];

export const demoPatientUser = { name: 'Juan Pérez', bg: '#F3C6CD', fg: '#B0344A' };
