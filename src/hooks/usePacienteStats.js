import { useEffect, useState } from 'react';
import { obtenerTurnosPaciente } from '../api/turnos';
import { adaptarListaTurnos } from '../utils/adaptarTurno';

const STATS_VACIAS = {
  turnosRealizados: 0,
  turnosCancelados: 0,
  proximoTurno: '—',
  ultimaConsulta: '—',
};

// Calcula las stats a partir de la lista de turnos ya adaptados.
// turno.estado es el label ('Realizado', 'Cancelado', ...) y turno.fechaHora el ISO crudo.
function calcularStats(turnos) {
  const ahora = Date.now();

  let realizados = 0;
  let cancelados = 0;
  let proximo = null; // { ts, fecha }
  let ultima = null;

  turnos.forEach((turno) => {
    if (turno.estado === 'Realizado') realizados += 1;
    if (turno.estado === 'Cancelado') cancelados += 1;

    const ts = turno.fechaHora ? new Date(turno.fechaHora).getTime() : NaN;
    if (Number.isNaN(ts)) return;

    // Próximo turno: el más cercano en el futuro que no esté cancelado ni realizado.
    if (ts >= ahora && turno.estado !== 'Cancelado' && turno.estado !== 'Realizado') {
      if (!proximo || ts < proximo.ts) proximo = { ts, fecha: turno.fecha };
    }

    // Última consulta: el turno realizado más reciente.
    if (turno.estado === 'Realizado') {
      if (!ultima || ts > ultima.ts) ultima = { ts, fecha: turno.fecha };
    }
  });

  return {
    turnosRealizados: realizados,
    turnosCancelados: cancelados,
    proximoTurno: proximo?.fecha || '—',
    ultimaConsulta: ultima?.fecha || '—',
  };
}

export default function usePacienteStats(id) {
  const [stats, setStats] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    // Sin usuarioId (ej: paciente sin usuario asociado) no podemos traer turnos.
    // Cortamos la carga y devolvemos stats vacías en vez de quedar colgados.
    if (!id) {
      setStats(STATS_VACIAS);
      setCargando(false);
      return undefined;
    }

    let activo = true;
    setCargando(true);

    obtenerTurnosPaciente(id)
      .then(adaptarListaTurnos)
      .then((turnos) => {
        if (activo) setStats(calcularStats(turnos));
      })
      .catch((err) => {
        console.error('Error al calcular las stats del paciente:', err);
        if (activo) setStats(STATS_VACIAS);
      })
      .finally(() => {
        if (activo) setCargando(false);
      });

    return () => {
      activo = false;
    };
  }, [id]);

  return {
    stats,
    cargando,
  };
}
