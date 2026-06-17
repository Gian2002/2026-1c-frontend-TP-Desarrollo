// Helpers para los slots devueltos por GET /turnos/disponibles.

// Servicio del slot: especialidad XOR práctica.
export function servicioDeSlot(slot) {
  if (slot.especialidad) {
    return { tipo: 'especialidad', id: slot.especialidad.id, nombre: slot.especialidad.nombre };
  }
  if (slot.practica) {
    return { tipo: 'practica', id: slot.practica.id, nombre: slot.practica.nombre };
  }
  return { tipo: null, id: null, nombre: 'Consulta' };
}

// Clave única de un slot (también identifica el ítem en el carrito).
export function claveSlot(slot) {
  const servicio = servicioDeSlot(slot);
  const sedeId = slot.sede?.id ?? '';
  return `${slot.medicoId}|${slot.fechaHora}|${servicio.tipo}:${servicio.id}|${sedeId}`;
}

// Ítem de carrito a partir de un slot del backend (incluye todo lo necesario para el POST).
export function itemDeSlot(slot) {
  return {
    claveSlot: claveSlot(slot),
    medicoId: slot.medicoId,
    medicoNombre: slot.medicoNombre,
    fechaHora: slot.fechaHora,
    sede: slot.sede,
    servicio: servicioDeSlot(slot),
    costoFinal: slot.costoFinal,
    costoBase: slot.costoBase,
    nivelCobertura: slot.nivelCobertura,
    porcentajeCobertura: slot.porcentajeCobertura,
  };
}

// Presentación de la cobertura por nivel del backend.
const COBERTURA = {
  TOTAL: { variant: 'success', rail: 'covered', label: 'Cubierto por tu plan', icono: 'checkCircle' },
  PARCIAL: { variant: 'info', rail: 'partial', label: 'Parcialmente cubierto', icono: 'info' },
  NO_CUBIERTA: { variant: 'danger', rail: 'out', label: 'No cubierto', icono: 'alert' },
};

export function presentacionCobertura(nivel, porcentaje) {
  const base = COBERTURA[nivel] || COBERTURA.NO_CUBIERTA;
  if (nivel === 'PARCIAL' && typeof porcentaje === 'number') {
    return { ...base, label: `Cubierto ${porcentaje}%` };
  }
  return base;
}
