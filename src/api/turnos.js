import apiClient from './client';

function limpiarParams(params = {}) {
  return Object.fromEntries(
    Object.entries(params).filter(
      ([, valor]) => valor !== undefined && valor !== null && valor !== ''
    )
  );
}

// GET /turnos/disponibles → { resultados, paginacion }
export function buscarTurnosDisponibles(params) {
  return apiClient
    .get('/turnos/disponibles', { params: limpiarParams(params) })
    .then((res) => res.data);
}

// POST /turnos → { message, data } (reserva un turno; estado RESERVADO)
export function reservarTurno(body) {
  return apiClient.post('/turnos', body).then((res) => res.data);
}

// GET /medicos/{usuarioId}/turnos 
export function obtenerTurnosMedico(usuarioId, params) {
  return apiClient
    .get(`/medicos/${usuarioId}/turnos`, { params: limpiarParams(params) })
    .then((res) => res.data);
}

export function obtenerTurnosPaciente(usuarioId, params) {
  return apiClient
    .get(`/pacientes/${usuarioId}/turnos`, { params: limpiarParams(params) })
    .then((res) => res.data);
}

export function aceptarTurno(turnoId, usuarioId) {
  return apiClient
    .patch(`/turnos/${turnoId}/aceptar`, { usuarioId })
    .then((res) => res.data);
}

export function realizarTurno(turnoId, usuarioId) {
  return apiClient
    .patch(`/turnos/${turnoId}/realizar`, { usuarioId })
    .then((res) => res.data);
}

export function cancelarTurno(turnoId, { usuarioId, motivo } = {}) {
  return apiClient
    .patch(`/turnos/${turnoId}/cancelar`, { usuarioId, motivo })
    .then((res) => res.data);
}
