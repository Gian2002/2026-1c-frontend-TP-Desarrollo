import { useMemo } from 'react';
import { TURNOS_MOCK } from '../mocks/turnosMock';

const MEDICO_MOCK = {
  nombre: 'Dra. Camila Torres',
  matricula: 'M.N. 145982',
  especialidades: ['Dermatología', 'Clínica médica', 'Cosmetología'],
  experiencia: '12 años de experiencia',
  modalidad: 'Atención presencial y virtual',
  email: 'camila.torres@sweetmedical.com',
  telefono: '11 4567 8901',
  duracionTurno: '30 min',
  turnosDisponibles: 18,
};

const SEDES_MOCK = [
  { nombre: 'Sede Centro',  direccion: 'Av. Corrientes 1124', dias: 'Lun, Mié y Vie', virtual: false },
  { nombre: 'Sede Palermo', direccion: 'Av. Santa Fe 2450',   dias: 'Mar y Jue',      virtual: false },
  { nombre: 'Teleconsulta', direccion: 'Atención virtual',    dias: 'Sábados',        virtual: true  },
];

const ESPECIALIDADES_MOCK = ['Dermatología', 'Clínica médica', 'Cosmetología'];
const PRACTICAS_MOCK      = ['Consulta dermatológica', 'Control dermatológico', 'Consulta inicial'];

const AGENDA_SEMANAL_MOCK = [
  { dia: 'Lunes',     horario: '09:00 a 13:00', sede: 'Sede Centro',  servicio: 'Dermatología' },
  { dia: 'Martes',    horario: '14:00 a 18:00', sede: 'Sede Palermo', servicio: 'Clínica médica' },
  { dia: 'Miércoles', horario: '09:00 a 13:00', sede: 'Sede Centro',  servicio: 'Consulta dermatológica' },
  { dia: 'Jueves',    horario: '14:00 a 18:00', sede: 'Sede Palermo', servicio: 'Dermatología' },
  { dia: 'Sábado',    horario: '09:00 a 12:00', sede: 'Teleconsulta', servicio: 'Seguimiento' },
];


export default function useHomeMedico() {
  const HOY = useMemo(() => new Date().toLocaleDateString('es-AR'), []);

  const turnosMedico = useMemo(
    () => TURNOS_MOCK.filter((t) => t.medico.nombre === MEDICO_MOCK.nombre),
    []
  );

  const turnosHoy = useMemo(
    () => turnosMedico.filter((t) => t.fecha === HOY).slice(0, 3),
    [turnosMedico, HOY]
  );

  const resumen = useMemo(() => {
    const reservados = turnosMedico.filter(
      (t) => t.estado === 'Confirmado' || t.estado === 'Pendiente'
    ).length;
    const proximo = turnosHoy[0];
    return {
      disponibles: MEDICO_MOCK.turnosDisponibles,
      reservados,
      proximoTurno: proximo ? `Hoy, ${proximo.hora}` : 'Sin turnos',
    };
  }, [turnosMedico, turnosHoy]);

  return {
    medico:        MEDICO_MOCK,
    sedes:         SEDES_MOCK,
    especialidades: ESPECIALIDADES_MOCK,
    practicas:     PRACTICAS_MOCK,
    agendaSemanal: AGENDA_SEMANAL_MOCK,
    turnosHoy,
    resumen,
  };
}