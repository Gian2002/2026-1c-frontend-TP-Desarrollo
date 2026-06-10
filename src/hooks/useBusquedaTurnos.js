import { useCallback, useState } from 'react';

import { buscarTurnosDisponibles } from '../api/turnos';
import { mensajeDeError } from '../api/client';

const ESTADO_INICIAL = {
  cargando: false,
  error: null,
  resultados: [],
  paginacion: null,
  buscado: false,
};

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
          resultados: data.resultados || [],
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
