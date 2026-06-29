import { useEffect, useMemo, useState } from 'react';

import { useSession } from '../contexts/SessionContext';
import {
  aceptarTurno,
  cancelarTurno,
  obtenerTurnosMedico,
  obtenerTurnosPaciente,
  realizarTurno,
  reprogramarTurno as reprogramarTurnoApi,
} from '../api/turnos';
import { adaptarListaTurnos, adaptarTurno } from '../utils/adaptarTurno';
import { crearOptionsDesdeValores } from '../utils/options';
import {
  convertirFechaInputAFechaTurno,
  esTurnoDeHoy,
  esTurnoPasado,
  parseFechaHoraTurno,
} from '../utils/fechasTurnos';

//input type="date"
const FECHA_OPTIONS = [
  { value: '', label: 'Todas las fechas' },
];

function ordenarPorFechaHora(lista) {
  return [...lista].sort((a, b) => {
    const fa = parseFechaHoraTurno(a);
    const fb = parseFechaHoraTurno(b);
    return (fa ? fa.getTime() : 0) - (fb ? fb.getTime() : 0);
  });
}

// Regla única de visibilidad: qué turnos se listan según el variant.
// (De esto salen tanto las secciones como las opciones de los filtros, así el
// selector de estado nunca ofrece un estado que el usuario no puede llegar a ver.)
function esTurnoVisible(turno, esMedico) {
  const hoy = esTurnoDeHoy(turno);
  const pasado = esTurnoPasado(turno);
  // Los turnos de días pasados no se listan en ninguno de los dos portales.
  if (!hoy && pasado) return false;
  // El médico ve los de hoy (aunque ya hayan pasado) para poder marcarlos "Realizado".
  if (esMedico) return true;
  // El paciente no ve cancelados ni turnos de hoy ya vencidos.
  return turno.estado !== 'Cancelado' && !pasado;
}

export default function useMisTurnos({ filtros, variant = 'paciente' }) {
  const { user } = useSession();
  const usuarioId = user?.usuarioId || user?.id || user?.sub;
  const esMedico = variant === 'medico';

  const [turnos, setTurnos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!usuarioId) {
      setTurnos([]);
      setCargando(false);
      setError('No se pudo cargar la agenda.');
      return;
    }

    setCargando(true);
    setError(null);

    const obtenerTurnos = esMedico ? obtenerTurnosMedico : obtenerTurnosPaciente;

    obtenerTurnos(usuarioId)
      .then(adaptarListaTurnos)
      .then((data) => {
        setTurnos(data);
        setCargando(false);
      })
      .catch((error) => {
        console.error('Error al cargar turnos:', error);
        setTurnos([]);
        setCargando(false);
        setError('No se pudieron cargar los turnos.');
      });
  }, [usuarioId, esMedico]);

  const reprogramarTurno = (turnoId, nuevaFechaHora, motivo = 'Reprogramación de turno') => {
    if (!turnoId || !nuevaFechaHora) return Promise.resolve();

    // Pega al backend y propaga el error para que el modal lo muestre inline.
    return reprogramarTurnoApi(turnoId, { usuarioId, nuevaFechaHora, motivo })
      .then((respuesta) => {
        const turnoActualizado = adaptarTurno(respuesta.data);
        setTurnos((prev) =>
          prev.map((turno) => (turno.id === turnoId ? turnoActualizado : turno))
        );
      });
  };

  const marcarTurnoRealizado = (turnoId) => {
    if (!turnoId) return;

    realizarTurno(turnoId, usuarioId)
      .then((respuesta) => {
        const turnoActualizado = adaptarTurno(respuesta.data);
        setTurnos((prev) =>
          prev.map((turno) => (turno.id === turnoId ? turnoActualizado : turno))
        );
      })
      .catch((error) => {
        console.error('Error al marcar turno como realizado:', error);
      });
  };

  const confirmarTurno = (turnoId) => {
    if (!turnoId) return;

    aceptarTurno(turnoId, usuarioId)
      .then((respuesta) => {
        const turnoActualizado = adaptarTurno(respuesta.data);
        setTurnos((prev) =>
          prev.map((turno) => (turno.id === turnoId ? turnoActualizado : turno))
        );
      })
      .catch((error) => {
        console.error('Error al confirmar turno:', error);
      });
  };

  const cancelarTurnoPorId = (turnoId, motivo) => {
    if (!turnoId) return Promise.resolve();

    // Devolvemos la promesa y dejamos propagar el error para que el modal lo muestre.
    return cancelarTurno(turnoId, { usuarioId, motivo })
      .then((respuesta) => {
        const turnoActualizado = adaptarTurno(respuesta.data);
        setTurnos((prev) =>
          prev.map((turno) => (turno.id === turnoId ? turnoActualizado : turno))
        );
      });
  };

  const turnosFiltrados = useMemo(() => {
    const texto = filtros.busqueda.trim().toLowerCase();
    const fechaFiltro = convertirFechaInputAFechaTurno(filtros.fecha);

    return turnos.filter((turno) => {
      const coincideBusqueda =
        !texto ||
        turno.paciente?.nombre?.toLowerCase().includes(texto) ||
        turno.paciente?.dni?.toString().includes(texto) ||
        turno.medico?.nombre?.toLowerCase().includes(texto) ||
        turno.practica?.toLowerCase().includes(texto) ||
        turno.sede?.toLowerCase().includes(texto) ||
        turno.especialidad?.toLowerCase().includes(texto);

      const coincideEstado =
        filtros.estado === 'Todos' || turno.estado === filtros.estado;

      const coincideSede =
        filtros.sede === 'Todos' || turno.sede === filtros.sede;

      const coincideEspecialidad =
        filtros.especialidad === 'Todos' ||
        turno.especialidad === filtros.especialidad;

      const coincideFecha =
        !fechaFiltro || turno.fecha === fechaFiltro;

      return (
        coincideBusqueda &&
        coincideEstado &&
        coincideSede &&
        coincideEspecialidad &&
        coincideFecha
      );
    });
  }, [turnos, filtros]);

  const turnosHoy = useMemo(() => {
    const visibles = turnosFiltrados.filter(
      (turno) => esTurnoVisible(turno, esMedico) && esTurnoDeHoy(turno)
    );
    return ordenarPorFechaHora(visibles);
  }, [turnosFiltrados, esMedico]);

  const turnosProximos = useMemo(() => {
    const visibles = turnosFiltrados.filter(
      (turno) => esTurnoVisible(turno, esMedico) && !esTurnoDeHoy(turno)
    );
    return ordenarPorFechaHora(visibles);
  }, [turnosFiltrados, esMedico]);

  // Las opciones de los filtros salen de los turnos visibles (no de los crudos),
  // así no se ofrecen estados/sedes/especialidades que el usuario no puede ver.
  const turnosVisibles = useMemo(
    () => turnos.filter((turno) => esTurnoVisible(turno, esMedico)),
    [turnos, esMedico]
  );

  const estadoOptions = useMemo(() => {
    return crearOptionsDesdeValores(
      turnosVisibles.map((turno) => turno.estado),
      'Todos los estados'
    );
  }, [turnosVisibles]);

  const sedeOptions = useMemo(() => {
    return crearOptionsDesdeValores(
      turnosVisibles.map((turno) => turno.sede),
      'Todas las sedes'
    );
  }, [turnosVisibles]);

  const especialidadOptions = useMemo(() => {
    return crearOptionsDesdeValores(
      turnosVisibles.map((turno) => turno.especialidad),
      'Todas las especialidades'
    );
  }, [turnosVisibles]);

  return {
    cargando,
    error,
    turnos: turnosFiltrados,
    turnosHoy,
    turnosProximos,
    estadoOptions,
    sedeOptions,
    especialidadOptions,
    fechaOptions: FECHA_OPTIONS,
    reprogramarTurno,
    marcarTurnoRealizado,
    confirmarTurno,
    cancelarTurno: cancelarTurnoPorId,
  };
}
