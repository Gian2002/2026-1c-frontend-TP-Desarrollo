const historialTurnosMock = [
  {
    id: 1,
    fecha: '25/11/2026',
    profesional: 'Dra. Camila Fernández',
    servicio: 'Dermatología',
    sede: 'Sede Palermo',
  },
  {
    id: 2,
    fecha: '12/08/2026',
    profesional: 'Dr. Mateo Herrera',
    servicio: 'Cardiología',
    sede: 'Sede Caballito',
  },
  {
    id: 3,
    fecha: '05/07/2026',
    profesional: 'Dra. Valentina Ríos',
    servicio: 'Consulta clínica',
    sede: 'Sede Belgrano',
  },
  {
    id: 4,
    fecha: '01/07/2026',
    profesional: 'Dr. Alejandro Benítez',
    servicio: 'Control clínico',
    sede: 'Sede Recoleta',
  },
  {
    id: 5,
    fecha: '28/05/2026',
    profesional: 'Dra. Sofía Martínez',
    servicio: 'Dermatología',
    sede: 'Sede Almagro',
  },
  {
    id: 6,
    fecha: '14/05/2026',
    profesional: 'Dr. Nicolás Acosta',
    servicio: 'Electrocardiograma',
    sede: 'Sede Belgrano',
  },
  {
    id: 7,
    fecha: '07/05/2026',
    profesional: 'Dra. Mariana Suárez',
    servicio: 'Consulta estética',
    sede: 'Teleconsulta',
    estado: 'Cancelado',
  },
  {
    id: 8,
    fecha: '22/04/2026',
    profesional: 'Dr. Martín González',
    servicio: 'Chequeo cardiovascular',
    sede: 'Sede Microcentro',
  },
];

function convertirFecha(fecha) {
  const [dia, mes, anio] = fecha.split('/');
  return new Date(Number(anio), Number(mes) - 1, Number(dia));
}

function obtenerHoySinHora() {
  const hoy = new Date();

  return new Date(
    hoy.getFullYear(),
    hoy.getMonth(),
    hoy.getDate()
  );
}

function calcularEstadoTurno(turno) {
  if (turno.estado === 'Cancelado') {
    return 'Cancelado';
  }

  const fechaTurno = convertirFecha(turno.fecha);
  const hoy = obtenerHoySinHora();

  return fechaTurno >= hoy ? 'Confirmado' : 'Realizado';
}

// VER SI ES NOMAS UN HIT AL BACK CON QUERY PARAMS :)
export function obtenerHistorialTurnosMock({ busqueda = '', estado = 'Todos' } = {}) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const texto = busqueda.toLowerCase().trim();

      const turnosConEstado = historialTurnosMock.map((turno) => ({
        ...turno,
        estado: calcularEstadoTurno(turno),
      }));

      const resultados = turnosConEstado
        .filter((turno) => {
          const coincideTexto =
            turno.fecha.toLowerCase().includes(texto) ||
            turno.profesional.toLowerCase().includes(texto) ||
            turno.servicio.toLowerCase().includes(texto) ||
            turno.sede.toLowerCase().includes(texto) ||
            turno.estado.toLowerCase().includes(texto);

          const coincideEstado =
            estado === 'Todos' || turno.estado === estado;

          return coincideTexto && coincideEstado;
        })
        .sort((a, b) => convertirFecha(b.fecha) - convertirFecha(a.fecha));

      resolve(resultados);
    }, 450);
  });
}