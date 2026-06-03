export const pacientesMock = [
  {
    id: 1,
    nombre: 'Juan Pérez',
    dni: '42.123.456',
    edad: 27,
    obraSocial: 'OSDE',
    fechaNacimiento: '14/08/1999',
    plan: '210',
  },
  {
    id: 2,
    nombre: 'Martina Gómez',
    dni: '39.882.120',
    edad: 31,
    obraSocial: 'Swiss Medical',
    fechaNacimiento: '22/03/1995',
    plan: 'SMG30',
  },
  {
    id: 3,
    nombre: 'Agustín Romero',
    dni: '40.552.891',
    edad: 29,
    obraSocial: 'Medicus',
    fechaNacimiento: '05/11/1997',
    plan: 'Classic',
  },
  {
    id: 4,
    nombre: 'Valentina Ríos',
    dni: '37.905.241',
    edad: 35,
    obraSocial: 'OSDI',
    fechaNacimiento: '17/06/1991',
    plan: 'Integral',
  },
  {
    id: 5,
    nombre: 'Federico Silva',
    dni: '35.781.440',
    edad: 40,
    obraSocial: 'Avilan',
    fechaNacimiento: '09/01/1986',
    plan: 'Plus',
  },
  {
    id: 6,
    nombre: 'Camila Torres',
    dni: '43.009.774',
    edad: 25,
    obraSocial: 'Medicuz',
    fechaNacimiento: '30/09/2001',
    plan: 'Joven',
  },
  {
    id: 7,
    nombre: 'Lucía Fernández',
    dni: '45.305.761',
    edad: 24,
    obraSocial: 'Medicus',
    fechaNacimiento: '11/04/2002',
    plan: 'Classic',
  },
  {
    id: 8,
    nombre: 'Pedro Ramírez',
    dni: '36.781.900',
    edad: 38,
    obraSocial: 'OSDI',
    fechaNacimiento: '25/02/1988',
    plan: 'Integral',
  },
  {
    id: 9,
    nombre: 'Sofía Molina',
    dni: '41.672.110',
    edad: 28,
    obraSocial: 'OSDE',
    fechaNacimiento: '19/07/1998',
    plan: '310',
  },
  {
    id: 10,
    nombre: 'Nicolás Herrera',
    dni: '34.229.812',
    edad: 42,
    obraSocial: 'Swiss Medical',
    fechaNacimiento: '03/12/1984',
    plan: 'SMG20',
  },
  {
    id: 11,
    nombre: 'Brenda Castro',
    dni: '38.901.228',
    edad: 33,
    obraSocial: 'Avilan',
    fechaNacimiento: '28/05/1993',
    plan: 'Base',
  },
  {
    id: 12,
    nombre: 'Tomás Acosta',
    dni: '46.118.992',
    edad: 23,
    obraSocial: 'Medicuz',
    fechaNacimiento: '16/10/2003',
    plan: 'Joven',
  },
  {
    id: 13,
    nombre: 'Julieta Méndez',
    dni: '44.772.501',
    edad: 26,
    obraSocial: 'OSDE',
    fechaNacimiento: '07/04/2000',
    plan: '210',
  },
];

export function obtenerPacienteMock(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const pacienteEncontrado = pacientesMock.find(
        (paciente) => paciente.id === Number(id)
      );

      if (!pacienteEncontrado) {
        reject(new Error('Paciente no encontrado'));
        return;
      }

      resolve(pacienteEncontrado);
    }, 500);
  });
}