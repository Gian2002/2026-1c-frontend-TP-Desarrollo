const ESTADO_LABEL = {
  RESERVADO: 'Pendiente',
  CONFIRMADO: 'Confirmado',
  CANCELADO: 'Cancelado',
  REALIZADO: 'Realizado',
  DISPONIBLE: 'Disponible',
};

function idDe(valor) {
  return valor?.id ?? valor?._id ?? valor;
}

function nombreDe(valor, fallback = '') {
  return valor?.nombre ?? valor?.descripcion ?? valor ?? fallback;
}

function formatearFecha(fechaHora) {
  if (!fechaHora) return '';

  const fecha = new Date(fechaHora);
  if (Number.isNaN(fecha.getTime())) return '';

  const dia = String(fecha.getDate()).padStart(2, '0');
  const mes = String(fecha.getMonth() + 1).padStart(2, '0');
  const anio = fecha.getFullYear();

  return `${dia}/${mes}/${anio}`;
}

function formatearHora(fechaHora) {
  if (!fechaHora) return '';

  const fecha = new Date(fechaHora);
  if (Number.isNaN(fecha.getTime())) return '';

  const hora = String(fecha.getHours()).padStart(2, '0');
  const minutos = String(fecha.getMinutes()).padStart(2, '0');

  return `${hora}:${minutos}`;
}

function adaptarPaciente(paciente = {}) {
  return {
    id: idDe(paciente),
    nombre: nombreDe(paciente, 'Paciente'),
    dni: paciente.dni || '',
    edad: paciente.edad || '',
    obraSocial: paciente.obraSocial?.nombre || paciente.obraSocial || '',
    plan: paciente.plan?.nombre || paciente.plan || '',
  };
}

function adaptarMedico(medico = {}) {
  return {
    id: idDe(medico),
    nombre: nombreDe(medico, 'Medico'),
    matricula: medico.matricula || '',
  };
}

export function adaptarTurno(turno = {}) {
  const practica = nombreDe(turno.practica, 'Consulta');
  const especialidad = nombreDe(turno.especialidad);
  const sede = nombreDe(turno.sede);

  return {
    id: idDe(turno),
    fechaHora: turno.fechaHora,
    fecha: formatearFecha(turno.fechaHora),
    hora: formatearHora(turno.fechaHora),
    estado: ESTADO_LABEL[turno.estado] || turno.estado || 'Pendiente',
    costo: turno.costo,
    paciente: adaptarPaciente(turno.paciente),
    medico: adaptarMedico(turno.medico),
    practica,
    especialidad,
    sede,
    direccion: turno.sede?.direccion || sede,
  };
}

export function adaptarListaTurnos(respuesta) {
  const turnos = Array.isArray(respuesta)
    ? respuesta
    : respuesta?.resultados || respuesta?.data || [];

  return turnos.map(adaptarTurno);
}
