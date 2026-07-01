import apiClient from './client';

// POST /pacientes → { message, data: pacienteDTO }. Body: { nombre, dni, fechaNacimiento, usuario }
// (los 3 primeros obligatorios; usuario = id del usuario asociado).
export function crearPaciente(body) {
  return apiClient.post('/pacientes', body).then((res) => res.data);
}

// GET /pacientes/:id → datos del paciente (incluye obraSocial {nombre} y plan {nombre})
export function getPacientePorId(id) {
  return apiClient.get(`/pacientes/${id}`).then((res) => res.data);
}

// PUT /pacientes/:id → { message, data: pacienteDTO }. Campos opcionales (ej: { obraSocialId, planId }).
export function actualizarPaciente(id, body) {
  return apiClient.put(`/pacientes/${id}`, body).then((res) => res.data);
}
