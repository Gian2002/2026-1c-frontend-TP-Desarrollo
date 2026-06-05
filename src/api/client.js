import axios from 'axios';

// Cliente HTTP compartido. La URL del backend se puede sobreescribir con
// REACT_APP_API_URL (archivo .env), por defecto apunta al backend local.
const apiClient = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8080',
  headers: { 'Content-Type': 'application/json' },
});

// Normaliza el mensaje de error del backend ({ message }) para la UI.
export function mensajeDeError(error, fallback = 'Ocurrió un error inesperado.') {
  return error?.response?.data?.message || error?.message || fallback;
}

export default apiClient;
