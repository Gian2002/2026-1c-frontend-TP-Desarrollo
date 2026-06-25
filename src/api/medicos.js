import apiClient from './client';

export function getMedicoPorId(id) {
  return apiClient.get(`/medicos/${id}`).then((res) => res.data);
}