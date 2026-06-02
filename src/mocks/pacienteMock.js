export const pacienteMock = {
  nombre: 'Lucía Fernández',
  dni: '32.456.789',
  edad: 34,
  obraSocial: 'OSDI',
  plan: '210',
};

export function obtenerPacienteMock() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(pacienteMock);
    }, 500);
  });
}