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
