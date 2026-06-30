import axios from 'axios';

// Cliente HTTP compartido. La URL del backend se puede sobreescribir con
// REACT_APP_API_URL (archivo .env), por defecto apunta al backend local.
const apiClient = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8080',
  headers: { 'Content-Type': 'application/json' },
});

// Agrega el token en cada request automáticamente
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Si el backend responde 401 → redirige al login
apiClient.interceptors.response.use(null, (error) => {
  const esLoginRequest = error.config?.url?.includes('/login');

  if (error.response?.status === 401 && !esLoginRequest) {
    localStorage.removeItem('token');
    window.location.href = '/login';
  }
  return Promise.reject(error);
});

// Normaliza el mensaje de error del backend ({ message }) para la UI.
export function mensajeDeError(error, fallback = 'Ocurrió un error inesperado.') {
  return error?.response?.data?.message || error?.message || fallback;
}

export default apiClient;
