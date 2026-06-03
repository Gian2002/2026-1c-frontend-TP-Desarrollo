export const pacienteMock = {
  nombre: 'Lucía Fernández',
  dni: '32.456.789',
  edad: 34,
  obraSocial: 'OSDI',
  fechaNacimiento: '11/04/2000',
  plan: '210',
};

export function obtenerPacienteMock() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(pacienteMock);
    }, 500);
  });
}