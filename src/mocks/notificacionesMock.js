export const NOTIFICACIONES_MOCK = [
  {
    id: 1,
    destinatarioRol: 'medico',
    remitente: 'Sistema',
    mensaje: 'Nuevo turno reservado por Leo Messi',
    leida: false,
    fecha: '10/11/2026',
  },
  {
    id: 2,
    destinatarioRol: 'medico',
    remitente: 'Sistema',
    mensaje: 'Se canceló el turno de Cristiano Ronaldo',
    leida: true,
    fecha: '09/11/2026',
  },
  {
    id: 3,
    destinatarioRol: 'medico',
    remitente: 'Administración',
    mensaje: 'Recordatorio de reunión mensual',
    leida: false,
    fecha: '11/11/2026',
  },
  {
    id: 4,
    destinatarioRol: 'paciente',
    remitente: 'Clínica',
    mensaje: 'Tu turno fue confirmado por Dra. Gray',
    leida: false,
    fecha: '10/11/2026',
  },
  {
    id: 5,
    destinatarioRol: 'paciente',
    remitente: 'Sistema',
    mensaje: 'Tus resultados de laboratorio están listos',
    leida: true,
    fecha: '08/11/2026',
  },
  {
    id: 6,
    destinatarioRol: 'paciente',
    remitente: 'Dr. House',
    mensaje: 'Tu turno fue reprogramado',
    leida: false,
    fecha: '11/11/2026',
  },
];

export const obtenerNotificacionesMock = (rol) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const notificaciones = NOTIFICACIONES_MOCK.filter(n => n.destinatarioRol === rol);
      resolve(notificaciones);
    }, 800);
  });
};
