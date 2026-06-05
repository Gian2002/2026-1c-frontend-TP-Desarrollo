export const usuariosMock = [
  { id: 1, email: 'juan@gmail.com', password: '123456', rol: 'paciente' },
  { id: 2, email: 'juana@gmail.com', password: '123456', rol: 'medico' },
  { id: 3, email: 'admin@gmail.com', password: '123456', rol: 'admin' },
];

export function loginMock(email, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!email || !password) {
        reject({ status: 400, message: 'Email y contraseña son requeridos' });
        return;
      }

      const usuario = usuariosMock.find(
        u => u.email === email && u.password === password
      );

      if (!usuario) {
        reject({ status: 401, message: 'Credenciales incorrectas' });
        return;
      }

      resolve({ usuario, token: 'mock-token-123' });
    }, 500);
  });
}