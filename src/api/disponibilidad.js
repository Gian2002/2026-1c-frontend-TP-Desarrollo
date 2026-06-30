import apiClient from './client';

export function getDisponibilidad(medicoId) {
  return apiClient
    .get(`/medicos/${medicoId}/disponibilidades`)
    .then((res) => res.data);
}

export function agregarDisponibilidades(medicoId, disponibilidades) {
  return apiClient
    .post(`/medicos/${medicoId}/disponibilidades`, { disponibilidades })
    .then((res) => res.data);
}

export function reemplazarDisponibilidades(medicoId, disponibilidades) {
  return apiClient
    .put(`/medicos/${medicoId}/disponibilidades`, { disponibilidades })
    .then((res) => res.data);
}

export function eliminarDisponibilidad(medicoId, idDisponibilidad) {
  return apiClient
    .delete(`/medicos/${medicoId}/disponibilidades/${idDisponibilidad}`)
    .then((res) => res.data);
}


export function getEspecialidadesMedico(medicoId) {
  return apiClient
    .get(`/medicos/${medicoId}/especialidades`)
    .then((res) => res.data);
}


export function agregarEspecialidadMedico(medicoId, nombre) {
  return apiClient
    .post(`/medicos/${medicoId}/especialidades`, { nombre })
    .then((res) => res.data);
}


export function eliminarEspecialidadMedico(medicoId, idEspecialidad) {
  return apiClient
    .delete(`/medicos/${medicoId}/especialidades/${idEspecialidad}`)
    .then((res) => res.data);
}

export function getPracticasMedico(medicoId) {
  return apiClient
    .get(`/medicos/${medicoId}/practicas`)
    .then((res) => res.data);
}


export function agregarPracticaMedico(medicoId, codigo) {
  return apiClient
    .post(`/medicos/${medicoId}/practicas`, { codigo })
    .then((res) => res.data);
}

export function eliminarPracticaMedico(medicoId, idPractica) {
  return apiClient
    .delete(`/medicos/${medicoId}/practicas/${idPractica}`)
    .then((res) => res.data);
}