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

// Las fechas del backend vienen en UTC (ISO con Z); la disponibilidad médica también se
// define en horas UTC, así que mostramos en UTC para no desfasar los horarios.
export function formatearHora(iso) {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return '';
  const hh = String(d.getUTCHours()).padStart(2, '0');
  const mm = String(d.getUTCMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

export function formatearFechaCorta(iso) {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return '';
  const dia = String(d.getUTCDate()).padStart(2, '0');
  const mes = String(d.getUTCMonth() + 1).padStart(2, '0');
  return `${dia}/${mes}`;
}

// "Lun 08/06 · 10:00"
export function formatearFechaHora(iso) {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return '';
  return `${DIAS_CORTOS[d.getUTCDay()]} ${formatearFechaCorta(iso)} · ${formatearHora(iso)}`;
}
