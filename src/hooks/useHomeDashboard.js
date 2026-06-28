import { useMemo, useState, useEffect } from 'react';

import { TURNOS_MOCK } from '../mocks/turnosMock';
import { COBERTURA_MOCK } from '../mocks/coberturaMock';
import { useSession } from '../contexts/SessionContext';
import { getNotificacionesUsuario } from '../api/notificaciones';

const PROXIMOS_EN_TABLA = 3;
const NOTIFICACIONES_RECIENTES = 3;

// Deriva ícono y color a partir del texto del mensaje (el mock no trae un tipo explícito).
function presentacionNotificacion(mensaje = '') {
  const texto = mensaje.toLowerCase();
  if (texto.includes('confirm')) return { icono: 'checkCircle', variant: 'success' };
  if (texto.includes('cancel')) return { icono: 'xCircle', variant: 'danger' };
  if (texto.includes('reprogram')) return { icono: 'calendarCheck', variant: 'warning' };
  if (texto.includes('resultado')) return { icono: 'activity', variant: 'info' };
  return { icono: 'bell', variant: 'info' };
}

// Adapta una notificación de la DB al shape presentacional que espera NotificacionItem.
function adaptarNotificacion(n) {
  const { icono, variant } = presentacionNotificacion(n.mensaje);
  return {
    id: n.id,
    icono,
    variant,
    leida: n.leida,
    titulo: n.mensaje,
    detalle: n.remitente ? `${n.remitente.nombre} ${n.remitente.apellido}` : 'Sistema',
    tiempo: n.fechaHoraCreacion,
  };
}

// Dashboard del paciente: próximo turno + cobertura + próximos turnos + notificaciones.
// Próximo turno y próximos turnos se derivan de TURNOS_MOCK (no se duplican datos).
export default function useHomeDashboard() {
  const { user } = useSession() || {};
  const [turnos, setTurnos] = useState(TURNOS_MOCK);
  const [notificaciones, setNotificaciones] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    let isMounted = true;
    
    if (!user?.id) {
      if (isMounted) setCargando(false);
      return;
    }

    setCargando(true);
    getNotificacionesUsuario(user.id)
      .then((data) => {
        if (isMounted) {
          const adaptadas = data
            .slice(0, NOTIFICACIONES_RECIENTES)
            .map(adaptarNotificacion);
          setNotificaciones(adaptadas);
          setCargando(false);
        }
      })
      .catch((err) => {
        console.error('Error al obtener notificaciones:', err);
        if (isMounted) setCargando(false);
      });

    return () => {
      isMounted = false;
    };
  }, [user?.id]);

  const turnosActivos = useMemo(
    () => turnos.filter((turno) => turno.estado !== 'Cancelado'),
    [turnos]
  );

  const proximoTurno = useMemo(() => {
    const turno = turnosActivos[0];
    if (!turno) return null;

    return {
      ...turno,
      // Etiqueta de cobertura para la tarjeta de próximo turno (maquetado).
      coberturaLabel: 'Cubierto por tu plan',
    };
  }, [turnosActivos]);

  const proximosTurnos = useMemo(
    () => turnosActivos.slice(1, 1 + PROXIMOS_EN_TABLA),
    [turnosActivos]
  );

  const cancelarTurno = (turnoId) => {
    setTurnos((prev) =>
      prev.map((turno) =>
        turno.id === turnoId ? { ...turno, estado: 'Cancelado' } : turno
      )
    );
  };

  return {
    cargando,
    error: null,
    proximoTurno,
    cobertura: COBERTURA_MOCK,
    proximosTurnos,
    notificaciones,
    cancelarTurno,
  };
}
