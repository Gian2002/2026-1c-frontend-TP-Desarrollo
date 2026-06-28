import apiClient from './client';

/**
 * Obtiene notificaciones paginadas según su tipo ('todas', 'nuevas', 'leidas').
 */
export function getNotificacionesUsuario(usuarioId, tipo = 'todas', page = 1, limit = 10) {
  let endpoint = `/usuarios/${usuarioId}/notificaciones`;
  if (tipo === 'nuevas') endpoint = `/usuarios/${usuarioId}/notificacionesNuevas`;
  if (tipo === 'leidas') endpoint = `/usuarios/${usuarioId}/notificacionesLeidas`;

  return apiClient
    .get(endpoint, { params: { page, limit } })
    .then((res) => res.data);
}

/**
 * Marca una notificación específica como leída.
 */
export function marcarNotificacionLeida(usuarioId, notificacionId) {
  return apiClient
    .put(`/usuarios/${usuarioId}/notificacionesNuevas/${notificacionId}`)
    .then((res) => res.data);
}
