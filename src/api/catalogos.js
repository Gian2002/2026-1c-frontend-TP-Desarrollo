import apiClient from './client';

// Endpoints de catálogo: cada uno devuelve un array directo.
export function getPacientes() {
  return apiClient.get('/pacientes').then((res) => res.data);
}

export function getMedicos() {
  return apiClient.get('/medicos').then((res) => res.data);
}

export function getEspecialidades() {
  return apiClient.get('/especialidades').then((res) => res.data);
}

export function getPracticas() {
  return apiClient.get('/practicas').then((res) => res.data);
}

export function getSedes() {
  return apiClient.get('/sedes').then((res) => res.data);
}

// GET /obrasSociales → [{ id, nombre, planes: [{ id, nombre }] }]
export function getObrasSociales() {
  return apiClient.get('/obrasSociales').then((res) => res.data);
}
