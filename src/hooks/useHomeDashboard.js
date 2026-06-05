import { useMemo } from 'react';

import { TURNOS_MOCK } from '../mocks/turnosMock';
import { COBERTURA_MOCK } from '../mocks/coberturaMock';
import { NOTIFICACIONES_MOCK } from '../mocks/notificacionesMock';

const PROXIMOS_EN_TABLA = 3;
const NOTIFICACIONES_RECIENTES = 3;

// Dashboard del paciente: próximo turno + cobertura + próximos turnos + notificaciones.
// Próximo turno y próximos turnos se derivan de TURNOS_MOCK (no se duplican datos).
export default function useHomeDashboard() {
  const proximoTurno = useMemo(() => {
    const turno = TURNOS_MOCK[0];
    if (!turno) return null;

    return {
      ...turno,
      // Etiqueta de cobertura para la tarjeta de próximo turno (maquetado).
      coberturaLabel: 'Cubierto por tu plan',
    };
  }, []);

  const proximosTurnos = useMemo(
    () => TURNOS_MOCK.slice(1, 1 + PROXIMOS_EN_TABLA),
    []
  );

  const notificaciones = useMemo(
    () => NOTIFICACIONES_MOCK.slice(0, NOTIFICACIONES_RECIENTES),
    []
  );

  return {
    cargando: false,
    error: null,
    proximoTurno,
    cobertura: COBERTURA_MOCK,
    proximosTurnos,
    notificaciones,
  };
}
