import { useEffect, useState } from 'react';
import { obtenerTurnosPaciente } from '../api/turnos';
import { adaptarListaTurnos } from '../utils/adaptarTurno';

export default function useHistorialTurnos({ pacienteId, busqueda, estado }) {
  const [turnos, setTurnos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    // Sin usuarioId no podemos consultar el historial: cortamos la carga y dejamos lista vacía.
    if (!pacienteId) {
      setTurnos([]);
      setCargando(false);
      return undefined;
    }

    let activo = true;
    setCargando(true);

    obtenerTurnosPaciente(pacienteId)
      .then(adaptarListaTurnos)
      .then((data) => {
        if (activo) setTurnos(data);
      })
      .catch((err) => {
        console.error('Error al cargar el historial de turnos:', err);
        if (activo) setTurnos([]);
      })
      .finally(() => {
        if (activo) setCargando(false);
      });

    return () => {
      activo = false;
    };
  }, [pacienteId]);

  // Filtrado derivado en render (no es un side effect → no va en useEffect).
  const texto = (busqueda || '').trim().toLowerCase();

  const turnosFiltrados = turnos.filter((turno) => {
    const coincideBusqueda =
      !texto ||
      turno.medico?.nombre?.toLowerCase().includes(texto) ||
      turno.practica?.toLowerCase().includes(texto) ||
      turno.especialidad?.toLowerCase().includes(texto) ||
      turno.sede?.toLowerCase().includes(texto);

    const coincideEstado =
      !estado || estado === 'Todos' || turno.estado === estado;

    return coincideBusqueda && coincideEstado;
  });

  return {
    turnos: turnosFiltrados,
    cargando,
  };
}