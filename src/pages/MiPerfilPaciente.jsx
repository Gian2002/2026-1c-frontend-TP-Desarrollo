import { useState } from 'react';

import PageHeader from '../components/page-header/PageHeader';
import PacienteCard from '../components/paciente-card/pacienteCard';
import CoberturaCard from '../components/home/CoberturaCard';
import PanelTurnos from '../components/panel-turnos/PanelTurnos';
import Card from '../components/card/Card';

import usePacienteDetalle from '../hooks/usePacienteDetalle';
import useHistorialTurnos from '../hooks/useHistorialTurnos';

import '../styles/pages/MiPerfil.css';

// ID del paciente logueado (mock: Juan Pérez con ID 1)
const PACIENTE_ID = 1;

export default function MiPerfil() {
  const [filtrosHistorial, setFiltrosHistorial] = useState({
    busqueda: '',
    estado: 'Todos',
  });

  const {
    paciente,
    cargando: cargandoPaciente,
    error: errorPaciente,
  } = usePacienteDetalle(PACIENTE_ID);

  const {
    turnos: historialTurnos,
    cargando: cargandoHistorial,
  } = useHistorialTurnos(filtrosHistorial);

  const cobertura = paciente
    ? {
        obraSocial: paciente.obraSocial,
        plan: paciente.plan,
        estado: 'Activa',
        ultimaActualizacion: '12 de junio de 2024',
      }
    : null;

  return (
    <div className="home">
      <PageHeader
        title="Mi perfil"
        subtitle="Actualizá tus datos personales y de cobertura."
      />

      {cargandoPaciente && (
        <Card style={{ padding: 24, color: 'var(--sm-fg-3)' }}>
          Cargando tu perfil...
        </Card>
      )}

      {errorPaciente && (
        <Card style={{ padding: 24, color: 'var(--sm-danger-fg)' }}>
          No pudimos cargar tu perfil.
        </Card>
      )}

      {!cargandoPaciente && !errorPaciente && paciente && (
        <>
<div className="home-grid2 perfil-grid">
  <PacienteCard
    nombre={paciente.nombre}
    dni={paciente.dni}
    fechaNacimiento={paciente.fechaNacimiento}
    edad={paciente.edad}
    obraSocial={paciente.obraSocial}
    plan={paciente.plan}
  />

  {cobertura && (
    <CoberturaCard
      cobertura={cobertura}
      buttonLabel="Modificar"
      className="home-cov--perfil"
    />
  )}
</div>

          <PanelTurnos
            titulo="Historial de turnos"
            descripcion="Consultá todos tus turnos pasados y confirmados."
            turnos={historialTurnos}
            cargando={cargandoHistorial}
            busqueda={filtrosHistorial.busqueda}
            onBusquedaChange={(valor) =>
              setFiltrosHistorial((prev) => ({
                ...prev,
                busqueda: valor,
              }))
            }
            estado={filtrosHistorial.estado}
            onEstadoChange={(valor) =>
              setFiltrosHistorial((prev) => ({
                ...prev,
                estado: valor,
              }))
            }
          />
        </>
      )}
    </div>
  );
}