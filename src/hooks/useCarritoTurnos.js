import { useCallback, useMemo, useState } from 'react';

import { reservarTurno } from '../api/turnos';
import { mensajeDeError } from '../api/client';

// Construye el body del POST /turnos a partir de un ítem del carrito.
function bodyReserva(item, pacienteId) {
  const body = {
    pacienteId,
    medicoId: item.medicoId,
    fechaHora: item.fechaHora,
    sedeId: item.sede?.id,
  };
  if (item.servicio?.tipo === 'especialidad') body.especialidadId = item.servicio.id;
  if (item.servicio?.tipo === 'practica') body.practicaId = item.servicio.id;
  return body;
}

// Carrito de turnos preseleccionados (client-side hasta confirmar).
export default function useCarritoTurnos() {
  const [items, setItems] = useState([]);

  const agregar = useCallback((item) => {
    setItems((prev) =>
      prev.some((i) => i.claveSlot === item.claveSlot) ? prev : [...prev, item]
    );
  }, []);

  const quitar = useCallback((claveSlot) => {
    setItems((prev) => prev.filter((i) => i.claveSlot !== claveSlot));
  }, []);

  const vaciar = useCallback(() => setItems([]), []);

  const contiene = useCallback(
    (claveSlot) => items.some((i) => i.claveSlot === claveSlot),
    [items]
  );

  const total = useMemo(
    () => items.reduce((acc, i) => acc + (i.costoFinal || 0), 0),
    [items]
  );

  // Reserva una lista arbitraria de ítems (un POST por turno). Devuelve un resultado
  // por ítem; los exitosos se quitan del carrito (si estaban).
  const confirmarItems = useCallback((lista, pacienteId) => {
    return Promise.allSettled(
      lista.map((item) => reservarTurno(bodyReserva(item, pacienteId)))
    ).then((resultados) => {
      const detalle = resultados.map((resultado, idx) => ({
        item: lista[idx],
        ok: resultado.status === 'fulfilled',
        mensaje:
          resultado.status === 'fulfilled'
            ? resultado.value?.message || 'Turno reservado.'
            : mensajeDeError(resultado.reason, 'No se pudo reservar.'),
      }));

      const exitosos = new Set(detalle.filter((d) => d.ok).map((d) => d.item.claveSlot));
      setItems((prev) => prev.filter((i) => !exitosos.has(i.claveSlot)));

      return detalle;
    });
  }, []);

  // Confirma todo el carrito.
  const confirmar = useCallback(
    (pacienteId) => confirmarItems(items, pacienteId),
    [items, confirmarItems]
  );

  return {
    items,
    agregar,
    quitar,
    vaciar,
    contiene,
    total,
    count: items.length,
    confirmar,
    confirmarItems,
  };
}
