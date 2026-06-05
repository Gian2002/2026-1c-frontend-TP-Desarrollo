// Configuraciones de navegación por persona.
// Cada item: { id, label, icon (nombre del Icon), to (ruta), count? (badge), end? }

export const patientNav = [
  { id: 'home',           label: 'Inicio',          icon: 'home',          to: '/paciente/home' },
  { id: 'buscar',         label: 'Buscar médicos',  icon: 'search',        to: '/paciente/buscar' },
  { id: 'turnos',         label: 'Mis turnos',      icon: 'calendarCheck', to: '/paciente/turnos' },
  { id: 'notificaciones', label: 'Notificaciones',  icon: 'bell',          to: '/paciente/notificaciones', count: 2 },
  { id: 'perfil',         label: 'Mi perfil',       icon: 'user',          to: '/paciente/perfil' },
];

export const providerNav = [
  { id: 'home',           label: 'Inicio',          icon: 'home',          to: '/medico/home' },
  { id: 'turnos',         label: 'Mis turnos',      icon: 'calendarCheck', to: '/medico/turnos' },
  { id: 'disponibilidad', label: 'Disponibilidad',  icon: 'calendar',      to: '/medico/disponibilidad' },
  { id: 'pacientes',      label: 'Pacientes',       icon: 'users',         to: '/medico/pacientes' },
  { id: 'notificaciones', label: 'Notificaciones',  icon: 'bell',          to: '/medico/notificaciones' },
  { id: 'perfil',         label: 'Mi perfil',       icon: 'stethoscope',   to: '/medico/perfil' },
];

export const demoPatientUser = {
  name: 'Juan Pérez',
  bg: '#F3C6CD',
  fg: '#B0344A',
};

export const demoProviderUser = {
  name: 'Dra. Camila Torres',
  bg: '#F3C6CD',
  fg: '#B0344A',
};