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

export function esTurnoDeHoy(turno) {
  const fechaTurno = parseFechaTurno(turno.fecha);

  if (!fechaTurno) return false;

  return esMismaFecha(fechaTurno, new Date());
}

export function esTurnoDeManana(turno) {
  const fechaTurno = parseFechaTurno(turno.fecha);

  if (!fechaTurno) return false;

  const manana = new Date();
  manana.setDate(manana.getDate() + 1);

  return esMismaFecha(fechaTurno, manana);
}

export function getTextoFechaTurno(turno) {
  const fechaTurno = parseFechaTurno(turno.fecha);

  if (!fechaTurno) return '';

  if (esTurnoDeHoy(turno)) return 'Hoy';
  if (esTurnoDeManana(turno)) return 'Mañana';

  const dia = String(fechaTurno.getDate()).padStart(2, '0');
  const mes = MESES_CORTOS[fechaTurno.getMonth()];

  return `${mes} ${dia}`;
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
  const fechaHora = parseFechaHoraTurno(turno);
  if (!fechaHora) return false;

  return ahora >= fechaHora;
}