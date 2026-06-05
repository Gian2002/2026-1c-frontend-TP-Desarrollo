import { useMemo, useState } from 'react';

import { TURNOS_MOCK } from '../mocks/turnosMock';
import { crearOptionsDesdeValores } from '../utils/options';
import {
  convertirFechaInputAFechaTurno,
  esTurnoDeHoy,
} from '../utils/fechasTurnos';

//input type="date"
const FECHA_OPTIONS = [
  { value: '', label: 'Todas las fechas' },
];

export default function useMisTurnos({ filtros }) {
  const [turnos, setTurnos] = useState(TURNOS_MOCK);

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

    setTurnos((prev) =>
      prev.map((turno) =>
        turno.id === turnoId
          ? {
            ...turno,
            estado: 'Realizado',
          }
          : turno
      )
    );
  };

  const confirmarTurno = (turnoId) => {
    if (!turnoId) return;

    setTurnos((prev) =>
      prev.map((turno) =>
        turno.id === turnoId
          ? {
            ...turno,
            estado: 'Confirmado',
          }
          : turno
      )
    );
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
    cargando: false,
    error: null,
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
  };
}