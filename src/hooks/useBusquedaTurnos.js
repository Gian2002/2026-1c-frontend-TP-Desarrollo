import { useCallback, useState } from 'react';

import { buscarTurnosDisponibles } from '../api/turnos';
import { claveSlot } from '../utils/turnosDisponibles';

const ESTADO_INICIAL = {
  cargando: false,
  error: null,
  resultados: [],
  paginacion: null,
  buscado: false,
};

// El endpoint de disponibilidad puede devolver slots repetidos (mismo médico,
// fecha/hora, servicio y sede): son el mismo turno reservable, así que los
// colapsamos para no mostrarlos dos veces ni compartir estado en el carrito.
function deduplicar(resultados) {
  const vistos = new Set();
  return resultados.filter((slot) => {
    const clave = claveSlot(slot);
    if (vistos.has(clave)) return false;
    vistos.add(clave);
    return true;
  });
}

// Maneja la búsqueda de turnos disponibles contra el backend (paginación server-side).
// `buscar(params)` recibe { pacienteId, ...filtros, page, pageSize } y actualiza el estado.
export default function useBusquedaTurnos() {
  const [estado, setEstado] = useState(ESTADO_INICIAL);

  const buscar = useCallback((params) => {
    setEstado((prev) => ({ ...prev, cargando: true, error: null }));

    return buscarTurnosDisponibles(params)
      .then((data) => {
        setEstado({
          cargando: false,
          error: null,
          resultados: deduplicar(data.resultados || []),
          paginacion: data.paginacion || null,
          buscado: true,
        });
      })
      .catch((error) => {
        const mensaje = error?.response?.status === 0 || error?.code === 'ECONNABORTED'
          ? 'Parece que hay un problema de conexión. Verifica tu conexión a internet.'
          : error?.response?.data?.message || 'No se pudieron buscar los turnos.';
        setEstado({
          cargando: false,
          error: mensaje,
          resultados: [],
          paginacion: null,
          buscado: true,
        });
      });
  }, []);

  const reiniciar = useCallback(() => setEstado(ESTADO_INICIAL), []);

  return { ...estado, buscar, reiniciar };
}
