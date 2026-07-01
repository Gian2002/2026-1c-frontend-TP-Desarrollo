// Días de la semana en el formato del backend (MAYÚSCULAS sin tilde) y sus
// etiquetas para la UI (con tilde). Centralizado acá para que médico y paciente
// muestren siempre los mismos nombres.

export const ORDEN_DIAS = ['LUNES', 'MARTES', 'MIERCOLES', 'JUEVES', 'VIERNES', 'SABADO', 'DOMINGO'];

export const DIA_LABELS = {
  LUNES:     'Lunes',
  MARTES:    'Martes',
  MIERCOLES: 'Miércoles',
  JUEVES:    'Jueves',
  VIERNES:   'Viernes',
  SABADO:    'Sábado',
  DOMINGO:   'Domingo',
};

// Etiqueta con tilde a partir de la clave del backend (fallback: la clave tal cual).
export function etiquetaDia(diaSemana) {
  return DIA_LABELS[diaSemana] || diaSemana;
}

// Comparador para ordenar por día de la semana según ORDEN_DIAS.
export function compararPorDia(a, b) {
  return ORDEN_DIAS.indexOf(a) - ORDEN_DIAS.indexOf(b);
}
