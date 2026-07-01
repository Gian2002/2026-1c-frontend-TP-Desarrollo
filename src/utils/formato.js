// Formatea un costo en pesos argentinos sin decimales (ej. 20000 -> "$20.000").
export function formatearCosto(costo) {
  if (!costo && costo !== 0) return null;

  return costo.toLocaleString('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  });
}

// Costo de un turno: 0 = totalmente cubierto por el plan ("Sin costo");
// null/undefined = desconocido (devuelve null para no mostrar nada).
export function formatearCostoTurno(costo) {
  if (costo === 0) return 'Sin costo';
  if (costo === null || costo === undefined) return null;

  return formatearCosto(costo);
}

const DIAS_CORTOS = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

// El backend manda los instantes en UTC (ISO con Z); todo se muestra en hora
// argentina (UTC-3) calculada explícitamente con `timeZone`, así el resultado no
// depende del huso de la máquina/CI y queda a prueba de cambios de DST.
export const ZONA_AR = 'America/Argentina/Buenos_Aires';

// Devuelve las partes (año, mes, día, hora, minuto, día de semana) de un instante
// ya convertido a hora AR. Base común de todos los formateadores y comparaciones.
export function partesEnAR(iso) {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return null;

  const partes = new Intl.DateTimeFormat('en-CA', {
    timeZone: ZONA_AR,
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', weekday: 'short',
    hour12: false,
  }).formatToParts(d);

  const get = (tipo) => partes.find((p) => p.type === tipo)?.value || '';
  return {
    anio: get('year'),
    mes: get('month'),
    dia: get('day'),
    hora: get('hour') === '24' ? '00' : get('hour'),
    minuto: get('minute'),
    diaSemana: get('weekday'),
  };
}

export function formatearHora(iso) {
  const p = partesEnAR(iso);
  return p ? `${p.hora}:${p.minuto}` : '';
}

export function formatearFecha(iso) {
  const p = partesEnAR(iso);
  return p ? `${p.dia}/${p.mes}/${p.anio}` : '';
}

export function formatearFechaCorta(iso) {
  const p = partesEnAR(iso);
  return p ? `${p.dia}/${p.mes}` : '';
}

// "Lun 08/06 · 10:00"
export function formatearFechaHora(iso) {
  const p = partesEnAR(iso);
  if (!p) return '';
  // Día de la semana de la fecha-calendario AR (independiente del huso).
  const indiceDia = new Date(Date.UTC(p.anio, p.mes - 1, p.dia)).getUTCDay();
  return `${DIAS_CORTOS[indiceDia]} ${p.dia}/${p.mes} · ${p.hora}:${p.minuto}`;
}

// Fecha y hora larga para notificaciones: "29/06/2026 10:30" (hora AR).
export function formatearFechaHoraLarga(iso) {
  const p = partesEnAR(iso);
  return p ? `${p.dia}/${p.mes}/${p.anio} ${p.hora}:${p.minuto}` : '';
}

// Reemplaza fechas ISO (ej. "2026-06-29T13:30:00.000Z") embebidas en un texto por el
// formato largo en hora AR ("29/06/2026 10:30"). El backend arma algunos mensajes de
// notificación incrustando la fecha cruda con toISOString(); esto las normaliza.
const RE_ISO = /\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?Z/g;

export function formatearFechasEnTexto(texto) {
  if (!texto) return texto;
  return String(texto).replace(RE_ISO, (iso) => formatearFechaHoraLarga(iso) || iso);
}

// Fecha de nacimiento a "DD/MM/YYYY". Acepta ISO ("1990-05-20T00:00:00.000Z"),
// "YYYY-MM-DD" o un valor ya en "DD/MM/YYYY" (idempotente). Parseo manual sobre la
// parte de fecha para que no dependa del huso horario (un nacimiento no tiene hora).
export function formatearFechaNacimiento(valor) {
  if (!valor) return '';
  const [anio, mes, dia] = String(valor).slice(0, 10).split('-');
  if (!anio || !mes || !dia) return String(valor); // ya venía formateado (ej. DD/MM/YYYY)
  return `${dia}/${mes}/${anio}`;
}
