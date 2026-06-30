import { formatearFecha, partesEnAR } from './formato';

const MESES_CORTOS = [
  'ENE',
  'FEB',
  'MAR',
  'ABR',
  'MAY',
  'JUN',
  'JUL',
  'AGO',
  'SEP',
  'OCT',
  'NOV',
  'DIC',
];

export function parseFechaTurno(fecha) {
  if (!fecha) return null;

  const [dia, mes, anio] = fecha.split('/').map(Number);

  if (!dia || !mes || !anio) return null;

  return new Date(anio, mes - 1, dia);
}

export function esMismaFecha(fechaA, fechaB) {
  if (!fechaA || !fechaB) return false;

  return (
    fechaA.getFullYear() === fechaB.getFullYear() &&
    fechaA.getMonth() === fechaB.getMonth() &&
    fechaA.getDate() === fechaB.getDate()
  );
}

// Instante (Date) del turno a partir del ISO UTC que manda el back. Base de las
// comparaciones temporales: comparar instantes es independiente del huso.
export function fechaHoraDeTurno(turno) {
  if (!turno?.fechaHora) return null;
  const f = new Date(turno.fechaHora);
  return Number.isNaN(f.getTime()) ? null : f;
}

// Fecha-calendario AR (DD/MM/YYYY) del turno: desde el instante UTC si está,
// si no desde el string ya formateado (fallback para datos sin fechaHora).
function fechaCalendarioAR(turno) {
  if (turno?.fechaHora) return formatearFecha(turno.fechaHora);
  return turno?.fecha || '';
}

export function esTurnoDeHoy(turno) {
  const fecha = fechaCalendarioAR(turno);
  if (!fecha) return false;
  return fecha === formatearFecha(new Date());
}

export function esTurnoDeManana(turno) {
  const fecha = fechaCalendarioAR(turno);
  if (!fecha) return false;
  const manana = new Date(Date.now() + 24 * 60 * 60 * 1000);
  return fecha === formatearFecha(manana);
}

export function getTextoFechaTurno(turno) {
  if (esTurnoDeHoy(turno)) return 'Hoy';
  if (esTurnoDeManana(turno)) return 'Mañana';

  // "MES DD" en hora AR (desde el instante; fallback al string DD/MM/YYYY).
  if (turno?.fechaHora) {
    const p = partesEnAR(turno.fechaHora);
    return p ? `${MESES_CORTOS[Number(p.mes) - 1]} ${p.dia}` : '';
  }

  const fechaTurno = parseFechaTurno(turno?.fecha);
  if (!fechaTurno) return '';
  const dia = String(fechaTurno.getDate()).padStart(2, '0');
  return `${MESES_CORTOS[fechaTurno.getMonth()]} ${dia}`;
}

export function convertirFechaInputAFechaTurno(fechaInput) {
  if (!fechaInput) return '';

  const [anio, mes, dia] = fechaInput.split('-');

  if (!anio || !mes || !dia) return '';

  return `${dia}/${mes}/${anio}`;
}

export function parseFechaHoraTurno(turno) {
  if (!turno?.fecha || !turno?.hora) return null;

  const fechaTurno = parseFechaTurno(turno.fecha);
  if (!fechaTurno) return null;

  const [hora, minutos] = turno.hora.split(':').map(Number);
  if (Number.isNaN(hora) || Number.isNaN(minutos)) return null;

  return new Date(
    fechaTurno.getFullYear(),
    fechaTurno.getMonth(),
    fechaTurno.getDate(),
    hora,
    minutos
  );
}

export function esTurnoPasado(turno, ahora = new Date()) {
  // Comparación por instante UTC (preciso e independiente del huso).
  const instante = fechaHoraDeTurno(turno) || parseFechaHoraTurno(turno);
  if (!instante) return false;

  return ahora >= instante;
}
