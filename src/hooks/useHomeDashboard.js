import { useCallback, useEffect, useState } from 'react';

import { useSession } from '../contexts/SessionContext';
import { getPerfilPacienteDeUsuario } from '../api/usuarios';
import { getPacientePorId } from '../api/pacientes';
import {
  obtenerTurnosPaciente,
  cancelarTurno as cancelarTurnoApi,
  reprogramarTurno as reprogramarTurnoApi,
  getTurnoPorId,
} from '../api/turnos';
import { getNotificacionesUsuario } from '../api/notificaciones';
import { adaptarListaTurnos } from '../utils/adaptarTurno';

const NOTIFICACIONES_RECIENTES = 3;

// Deriva ícono y color a partir del texto del mensaje (el back no trae un tipo explícito).
function presentacionNotificacion(mensaje = '') {
  const texto = mensaje.toLowerCase();
  if (texto.includes('confirm')) return { icono: 'checkCircle', variant: 'success' };
  if (texto.includes('cancel')) return { icono: 'xCircle', variant: 'danger' };
  if (texto.includes('reprogram')) return { icono: 'calendarCheck', variant: 'warning' };
  if (texto.includes('resultado')) return { icono: 'activity', variant: 'info' };
  return { icono: 'bell', variant: 'info' };
}

function formatearFechaNotif(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d
    .toLocaleString('es-AR', {
      year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit',
    })
    .replace(',', '');
}

// Adapta una notificación del backend al shape que espera NotificacionItem.
// El mensaje ya nombra al médico/paciente, así que no repetimos el remitente.
function adaptarNotificacion(n) {
  const { icono, variant } = presentacionNotificacion(n.mensaje);
  return {
    id: n.id,
    icono,
    variant,
    leida: n.leida,
    titulo: n.mensaje,
    tiempo: formatearFechaNotif(n.fechaHoraCreacion),
    turnoId: n.turnoId,
  };
}

function fechaDeTurno(turno) {
  if (!turno?.fechaHora) return null;
  const f = new Date(turno.fechaHora);
  return Number.isNaN(f.getTime()) ? null : f;
}

// Etiqueta de cobertura para el próximo turno, según el plan del paciente y el costo final.
function etiquetaCobertura(paciente, costo) {
  if (!paciente?.plan) return { coberturaLabel: 'Sin cobertura', coberturaCubierta: false };
  if (costo === 0) return { coberturaLabel: 'Cubierto por tu plan', coberturaCubierta: true };
  if (typeof costo === 'number' && costo > 0) return { coberturaLabel: 'Cobertura parcial', coberturaCubierta: true };
  return { coberturaLabel: 'Según tu plan', coberturaCubierta: true };
}

// Dashboard del paciente: próximo turno + cobertura + próximos turnos + notificaciones.
// Datos reales del backend, resueltos a partir del usuario logueado (JWT).
export default function useHomeDashboard() {
  const { user } = useSession() || {};
  const usuarioId = user?.usuarioId || user?.id || user?.sub;

  const [estado, setEstado] = useState({
    cargando: true,
    error: null,
    proximoTurno: null,
    cobertura: null,
    notificaciones: [],
  });

  const cargar = useCallback(() => {
    const vacio = { proximoTurno: null, cobertura: null, notificaciones: [] };

    if (!usuarioId) {
      setEstado({ cargando: false, error: 'No hay una sesión activa.', ...vacio });
      return;
    }

    setEstado((prev) => ({ ...prev, cargando: true, error: null }));

    Promise.all([
      obtenerTurnosPaciente(usuarioId).then(adaptarListaTurnos),
      getPerfilPacienteDeUsuario(usuarioId).then((perfil) => getPacientePorId(perfil.perfilId)),
      // Las notificaciones no deben tumbar la home: si fallan, quedan vacías.
      getNotificacionesUsuario(usuarioId, 'todas', 1, NOTIFICACIONES_RECIENTES)
        .then((res) => res?.data || [])
        .catch(() => []),
    ])
      .then(([turnos, paciente, notifs]) => {
        const ahora = new Date();
        const futuros = turnos
          .filter((t) => t.estado !== 'Cancelado')
          .map((t) => ({ turno: t, fecha: fechaDeTurno(t) }))
          .filter(({ fecha }) => fecha && fecha >= ahora)
          .sort((a, b) => a.fecha - b.fecha)
          .map(({ turno }) => turno);

        const cobertura = {
          obraSocial: paciente?.obraSocial?.nombre || 'Sin obra social',
          plan: paciente?.plan?.nombre || 'Sin plan',
          // El back no expone un "estado" de cobertura: lo derivamos de si tiene plan.
          estado: paciente?.plan ? 'Activa' : 'Sin cobertura',
        };
        const notificaciones = notifs.slice(0, NOTIFICACIONES_RECIENTES).map(adaptarNotificacion);
        const primer = futuros[0] || null;

        const aplicar = (proximoTurno) =>
          setEstado({ cargando: false, error: null, proximoTurno, cobertura, notificaciones });

        if (!primer) {
          aplicar(null);
          return;
        }

        // El listado no trae el costo: traemos el detalle SOLO del próximo turno para mostrarlo.
        getTurnoPorId(primer.id)
          .then((detalle) => {
            const costo = detalle?.costo;
            aplicar({ ...primer, costo, ...etiquetaCobertura(paciente, costo) });
          })
          .catch(() => {
            aplicar({ ...primer, ...etiquetaCobertura(paciente, undefined) });
          });
      })
      .catch((error) => {
        console.error('Error al cargar la home del paciente:', error);
        setEstado({ cargando: false, error: 'No pudimos cargar tu inicio.', ...vacio });
      });
  }, [usuarioId]);

  useEffect(() => {
    cargar();
  }, [cargar]);

  const cancelarTurno = useCallback(
    (turnoId, motivo) => {
      if (!turnoId || !usuarioId) return Promise.resolve();
      // Propaga el error para que el modal de cancelación lo muestre inline (igual que MisTurnos).
      return cancelarTurnoApi(turnoId, { usuarioId, motivo }).then(() => cargar());
    },
    [usuarioId, cargar]
  );

  const reprogramarTurno = useCallback(
    (turnoId, nuevaFechaHora, motivo = 'Reprogramación de turno') => {
      if (!turnoId || !nuevaFechaHora || !usuarioId) return Promise.resolve();
      return reprogramarTurnoApi(turnoId, { usuarioId, nuevaFechaHora, motivo }).then(() => cargar());
    },
    [usuarioId, cargar]
  );

  return {
    cargando: estado.cargando,
    error: estado.error,
    proximoTurno: estado.proximoTurno,
    cobertura: estado.cobertura,
    notificaciones: estado.notificaciones,
    cancelarTurno,
    reprogramarTurno,
  };
}
