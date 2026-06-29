import { useCallback, useEffect, useMemo, useState } from 'react';

import usePacienteActual from './usePacienteActual';
import { getPacientePorId, actualizarPaciente } from '../api/pacientes';
import { obtenerTurnosPaciente } from '../api/turnos';
import { adaptarListaTurnos } from '../utils/adaptarTurno';
import { parseFechaHoraTurno } from '../utils/fechasTurnos';

// "1990-05-20T..." → "20/05/1990" (parseo manual para no depender del huso horario).
function formatearFechaNacimiento(valor) {
  if (!valor) return '';
  const [anio, mes, dia] = String(valor).slice(0, 10).split('-');
  if (!anio || !mes || !dia) return String(valor);
  return `${dia}/${mes}/${anio}`;
}

function calcularEdad(valor) {
  const [anio, mes, dia] = String(valor || '').slice(0, 10).split('-').map(Number);
  if (!anio) return '';
  const hoy = new Date();
  let edad = hoy.getFullYear() - anio;
  const diffMes = hoy.getMonth() + 1 - mes;
  if (diffMes < 0 || (diffMes === 0 && hoy.getDate() < dia)) edad -= 1;
  return edad;
}

// Mapea un paciente del backend (pacienteDTO) al shape que consumen las cards del perfil.
function adaptarPacientePerfil(dto = {}) {
  return {
    id: dto.id,
    nombre: dto.nombre || '',
    dni: dto.dni || '',
    fechaNacimiento: formatearFechaNacimiento(dto.fechaNacimiento),
    edad: calcularEdad(dto.fechaNacimiento),
    obraSocial: dto.obraSocial?.nombre || '',
    obraSocialId: dto.obraSocial?.id || '',
    plan: dto.plan?.nombre || '',
    planId: dto.plan?.id || '',
  };
}

// Turno adaptado → fila del historial (lo que espera PanelTurnos).
function aFilaHistorial(turno) {
  return {
    id: turno.id,
    fecha: turno.fecha,
    profesional: turno.medico?.nombre || '',
    servicio: turno.practica || turno.especialidad || '',
    sede: turno.sede || '',
    estado: turno.estado,
    costo: turno.costo,
  };
}

// Perfil del paciente logueado: datos personales + cobertura + historial de turnos.
// El historial se filtra en memoria según `filtros` (búsqueda, estado, fecha).
export default function usePerfilPaciente(filtros = {}) {
  const { usuarioId, pacienteId, cargando: cargandoId, error: errorId } = usePacienteActual();

  const [paciente, setPaciente] = useState(null);
  const [cargandoPaciente, setCargandoPaciente] = useState(true);
  const [errorPaciente, setErrorPaciente] = useState(null);

  const [historialCompleto, setHistorialCompleto] = useState([]);
  const [cargandoHistorial, setCargandoHistorial] = useState(true);

  // Datos del paciente (vía paciente.id real).
  useEffect(() => {
    if (cargandoId) return;

    if (!pacienteId) {
      setPaciente(null);
      setCargandoPaciente(false);
      setErrorPaciente(errorId || 'No se pudo identificar al paciente.');
      return;
    }

    setCargandoPaciente(true);
    setErrorPaciente(null);

    getPacientePorId(pacienteId)
      .then((dto) => setPaciente(adaptarPacientePerfil(dto)))
      .catch((error) => {
        console.error('Error al cargar el perfil del paciente:', error);
        setPaciente(null);
        setErrorPaciente('No pudimos cargar tu perfil.');
      })
      .finally(() => setCargandoPaciente(false));
  }, [pacienteId, cargandoId, errorId]);

  // Historial de turnos (todos), ordenado del más reciente al más antiguo.
  useEffect(() => {
    if (cargandoId) return;

    if (!usuarioId) {
      setHistorialCompleto([]);
      setCargandoHistorial(false);
      return;
    }

    setCargandoHistorial(true);

    obtenerTurnosPaciente(usuarioId)
      .then(adaptarListaTurnos)
      .then((turnos) => {
        const ordenados = [...turnos].sort((a, b) => {
          const fa = parseFechaHoraTurno(a);
          const fb = parseFechaHoraTurno(b);
          return (fb ? fb.getTime() : 0) - (fa ? fa.getTime() : 0);
        });
        setHistorialCompleto(ordenados.map(aFilaHistorial));
      })
      .catch((error) => {
        console.error('Error al cargar el historial de turnos:', error);
        setHistorialCompleto([]);
      })
      .finally(() => setCargandoHistorial(false));
  }, [usuarioId, cargandoId]);

  const historial = useMemo(() => {
    const texto = (filtros.busqueda || '').trim().toLowerCase();
    const estado = filtros.estado || 'Todos';
    const fecha = filtros.fecha || '';

    return historialCompleto.filter((fila) => {
      const coincideTexto =
        !texto ||
        fila.profesional.toLowerCase().includes(texto) ||
        fila.servicio.toLowerCase().includes(texto) ||
        fila.sede.toLowerCase().includes(texto) ||
        fila.estado.toLowerCase().includes(texto) ||
        fila.fecha.includes(texto);

      const coincideEstado = estado === 'Todos' || fila.estado === estado;

      // El input date entrega YYYY-MM-DD; la fila guarda DD/MM/YYYY.
      const coincideFecha =
        !fecha || fila.fecha === fecha.split('-').reverse().join('/');

      return coincideTexto && coincideEstado && coincideFecha;
    });
  }, [historialCompleto, filtros.busqueda, filtros.estado, filtros.fecha]);

  // Cambia la cobertura del paciente (PUT) y refleja la respuesta en el estado.
  const actualizarCobertura = useCallback(
    ({ obraSocialId, planId }) => {
      if (!pacienteId) return Promise.resolve();
      // Propaga el error para que el modal lo muestre inline.
      return actualizarPaciente(pacienteId, { obraSocialId, planId }).then((respuesta) => {
        setPaciente(adaptarPacientePerfil(respuesta?.data));
      });
    },
    [pacienteId]
  );

  return {
    paciente,
    cargando: cargandoId || cargandoPaciente,
    error: errorPaciente,
    historial,
    cargandoHistorial,
    actualizarCobertura,
  };
}
