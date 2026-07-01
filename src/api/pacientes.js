import apiClient from './client';

// GET /pacientes/:id → datos del paciente (incluye obraSocial {nombre} y plan {nombre})
export function getPacientePorId(id) {
  return apiClient.get(`/pacientes/${id}`).then((res) => res.data);
}

// PUT /pacientes/:id → { message, data: pacienteDTO }. Campos opcionales (ej: { obraSocialId, planId }).
export function actualizarPaciente(id, body) {
  return apiClient.put(`/pacientes/${id}`, body).then((res) => res.data);
}
