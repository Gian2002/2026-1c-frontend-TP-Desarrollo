import { useState } from 'react';
import { useParams } from 'react-router-dom';

import Placeholder from '../components/placeholder/Placeholder';
import PacienteCard from '../components/paciente-card/PacienteCard';
import PanelTurnos from '../components/panel-turnos/PanelTurnos';

import usePacienteDetalle from '../hooks/usePacienteDetalle';
import usePacienteStats from '../hooks/usePacienteStats';
import useHistorialTurnos from '../hooks/useHistorialTurnos';

import citasIcon from '../assets/icons/citas.svg';
import canceladoIcon from '../assets/icons/cancelado.svg';
import pendienteIcon from '../assets/icons/pendiente.svg';
import confirmadoIcon from '../assets/icons/confirmado.svg';

import '../styles/pages/DetallePaciente.css';

function normalizarFechaParaInput(fecha) {
  if (!fecha) return '';

  const [dia, mes, anio] = fecha.split('/');
  return `${anio}-${mes}-${dia}`;
}

export default function DetallePaciente() {
  const { id } = useParams();

  const [busquedaTurnos, setBusquedaTurnos] = useState('');
  const [estadoTurnos, setEstadoTurnos] = useState('Todos');
  const [fechaFiltro, setFechaFiltro] = useState('');

  const {
    paciente,
    cargando: cargandoPaciente,
    error: errorPaciente,
  } = usePacienteDetalle(id);

  // El endpoint de turnos del paciente busca por usuarioId, no por el _id del paciente.
  // Lo tomamos del paciente ya cargado; hasta entonces estos hooks no disparan (guarda interna).
  const usuarioId = paciente?.usuarioId;

  const {
    stats,
    cargando: cargandoStats,
  } = usePacienteStats(usuarioId);

  const {
    turnos,
    cargando: cargandoTurnos,
  } = useHistorialTurnos({
    pacienteId: usuarioId,
    busqueda: busquedaTurnos,
    estado: estadoTurnos,
  });

  const turnosFiltrados = turnos.filter((turno) => {
    const coincideFecha =
      fechaFiltro === '' ||
      normalizarFechaParaInput(turno.fecha) === fechaFiltro;

    return coincideFecha;
  });

  const cargando = cargandoPaciente || cargandoStats;

  const pacienteStats = stats
    ? [
        {
          id: 'realizados',
          icon: confirmadoIcon,
          label: 'Turnos realizados',
          value: stats.turnosRealizados,
          variant: 'success',
        },
        {
          id: 'cancelados',
          icon: canceladoIcon,
          label: 'Turnos cancelados',
          value: stats.turnosCancelados,
          variant: 'danger',
        },
        {
          id: 'proximo',
          icon: citasIcon,
          label: 'Próximo turno',
          value: stats.proximoTurno,
        },
        {
          id: 'ultima',
          icon: pendienteIcon,
          label: 'Última consulta',
          value: stats.ultimaConsulta,
        },
      ]
    : [];

  return (
    <div className="detalle-paciente-page">
      <Placeholder
        title="Detalle del paciente"
        subtitle="Consultá los datos personales y de cobertura del paciente."
      >
        {cargando && (
          <p className="sm-loading-text">Cargando datos del paciente...</p>
        )}

        {!cargando && errorPaciente && (
          <p className="sm-loading-text">
            No pudimos encontrar ese paciente.
          </p>
        )}

        {!cargando && paciente && stats && (
          <>
            <div className="detalle-paciente-top">
              <PacienteCard
                nombre={paciente.nombre}
                dni={paciente.dni}
                fechaNacimiento={paciente.fechaNacimiento}
                edad={paciente.edad}
                obraSocial={paciente.obraSocial}
                plan={paciente.plan}
              />
            </div>

            {pacienteStats.length > 0 && (
              <div className="detalle-paciente-stats">
                {pacienteStats.map((stat) => (
                  <div
                    key={stat.id}
                    className={`detalle-stat-card${
                      stat.variant ? ` detalle-stat-card--${stat.variant}` : ''
                    }`}
                  >
                    <img
                      className="detalle-stat-card__icon"
                      src={stat.icon}
                      alt=""
                      aria-hidden="true"
                    />
                    <div className="detalle-stat-card__body">
                      <span className="detalle-stat-card__value">{stat.value}</span>
                      <span className="detalle-stat-card__label">{stat.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <PanelTurnos
              titulo="Historial de turnos"
              descripcion="Buscá por profesional, fecha, servicio, sede o estado."
              turnos={turnosFiltrados}
              cargando={cargandoTurnos}
              busqueda={busquedaTurnos}
              onBusquedaChange={setBusquedaTurnos}
              estado={estadoTurnos}
              onEstadoChange={setEstadoTurnos}
              fechaFiltro={fechaFiltro}
              onFechaFiltroChange={setFechaFiltro}
            />
          </>
        )}
      </Placeholder>
    </div>
  );
}
