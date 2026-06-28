import apiClient from './client';

export function login(email, password) {
  return apiClient.post('/usuarios/login', { email, password }).then((res) => res.data);
}

export function registro(body) {
  return apiClient.post('/usuarios', body).then((res) => res.data);
}