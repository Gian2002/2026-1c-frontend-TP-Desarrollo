// Notificaciones del paciente (mock). Pensado para reutilizarse en la página Notificaciones.
// variant define el color del icono: 'warning' | 'info' | 'success' | 'danger'.
export const NOTIFICACIONES_MOCK = [
  {
    id: 1,
    icono: 'calendarCheck',
    variant: 'warning',
    leida: false,
    titulo: 'El médico propuso modificar tu turno del 12/06.',
    detalle: 'Revisá las opciones disponibles.',
    tiempo: 'Hace 1 hora',
  },
  {
    id: 2,
    icono: 'bell',
    variant: 'info',
    leida: false,
    titulo: 'Recordatorio: tenés un turno mañana a las 09:00.',
    detalle: 'Dra. Camila Torres · Dermatología',
    tiempo: 'Hace 3 horas',
  },
  {
    id: 3,
    icono: 'checkCircle',
    variant: 'success',
    leida: true,
    titulo: 'Tu reserva fue confirmada exitosamente.',
    detalle: 'Dra. Valentina Ríos · Cardiología',
    tiempo: 'Ayer, 14:22',
  },
  {
    id: 4,
    icono: 'xCircle',
    variant: 'danger',
    leida: true,
    titulo: 'Se canceló tu turno del 20/06.',
    detalle: 'Dra. Camila Torres · Dermatología',
    tiempo: 'Hace 2 días',
  },
];
