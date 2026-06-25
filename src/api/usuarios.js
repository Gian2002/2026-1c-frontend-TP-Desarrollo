import apiClient from './client';

export function getPerfilUsuario(usuarioId, rol) {
  return apiClient
    .get(`/usuarios/${usuarioId}/perfil`, { params: { rol } })
    .then((res) => res.data);
}

export function getPerfilMedicoDeUsuario(usuarioId) {
  return getPerfilUsuario(usuarioId, 'medico');
}

export function getPerfilPacienteDeUsuario(usuarioId) {
  return getPerfilUsuario(usuarioId, 'paciente');
}
