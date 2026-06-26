import { useEffect, useMemo, useState } from 'react';

import { useSession } from '../contexts/SessionContext';
import {
  aceptarTurno,
  cancelarTurno,
  obtenerTurnosMedico,
  obtenerTurnosPaciente,
  realizarTurno,
} from '../api/turnos';
import { adaptarListaTurnos, adaptarTurno } from '../utils/adaptarTurno';
import { crearOptionsDesdeValores } from '../utils/options';
import {
  convertirFechaInputAFechaTurno,
  esTurnoDeHoy,
} from '../utils/fechasTurnos';

//input type="date"
const FECHA_OPTIONS = [
  { value: '', label: 'Todas las fechas' },
];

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

  const reprogramarTurno = (turnoId, disponibilidad) => {
    if (!turnoId || !disponibilidad) return;

    const [fecha, hora] = disponibilidad.split(' - ');
    if (!fecha || !hora) return;

    setTurnos((prev) =>
      prev.map((turno) =>
        turno.id === turnoId
          ? {
            ...turno,
            fecha,
            hora,
            estado: 'Confirmado',
          }
          : turno
      )
    );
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

  const cancelarTurnoPorId = (turnoId) => {
    if (!turnoId) return;

    cancelarTurno(turnoId, { usuarioId })
      .then((respuesta) => {
        const turnoActualizado = adaptarTurno(respuesta.data);
        setTurnos((prev) =>
          prev.map((turno) => (turno.id === turnoId ? turnoActualizado : turno))
        );
      })
      .catch((error) => {
        console.error('Error al cancelar turno:', error);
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
    return turnosFiltrados.filter((turno) => esTurnoDeHoy(turno));
  }, [turnosFiltrados]);

  const turnosProximos = useMemo(() => {
    return turnosFiltrados.filter((turno) => !esTurnoDeHoy(turno));
  }, [turnosFiltrados]);

  const estadoOptions = useMemo(() => {
    return crearOptionsDesdeValores(
      turnos.map((turno) => turno.estado),
      'Todos los estados'
    );
  }, [turnos]);

  const sedeOptions = useMemo(() => {
    return crearOptionsDesdeValores(
      turnos.map((turno) => turno.sede),
      'Todas las sedes'
    );
  }, [turnos]);

  const especialidadOptions = useMemo(() => {
    return crearOptionsDesdeValores(
      turnos.map((turno) => turno.especialidad),
      'Todas las especialidades'
    );
  }, [turnos]);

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
