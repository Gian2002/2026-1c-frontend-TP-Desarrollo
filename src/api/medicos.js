import apiClient from './client';

// POST /medicos → { message, data: medicoDTO }. Body: { matricula, nombre, usuario }
// (matricula y nombre obligatorios; usuario = id del usuario asociado).
export function crearMedico(body) {
  return apiClient.post('/medicos', body).then((res) => res.data);
}

export function getMedicoPorId(id) {
  return apiClient.get(`/medicos/${id}`).then((res) => res.data);
}

// PUT /medicos/:id → { message, data: medicoDTO }. Update parcial: solo pisa los
// campos enviados. Para gestionar las sedes del médico se manda { sedes: [ids] }.
export function actualizarMedico(id, body) {
  return apiClient.put(`/medicos/${id}`, body).then((res) => res.data);
}