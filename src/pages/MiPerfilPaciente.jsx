import { useEffect, useState } from 'react';

import PageHeader from '../components/page-header/PageHeader';
import PacienteCard from '../components/paciente-card/PacienteCard';
import CoberturaCard from '../components/home/CoberturaCard';
import PanelTurnos from '../components/panel-turnos/PanelTurnos';
import Card from '../components/card/Card';
import CambiarCoberturaModal from '../components/modals/cambiar-cobertura-modal/CambiarCoberturaModal';

import usePacienteDetalle from '../hooks/usePacienteDetalle';
import useHistorialTurnos from '../hooks/useHistorialTurnos';

import '../styles/pages/MiPerfil.css';

// ID del paciente logueado (mock: Juan Pérez con ID 1)
const PACIENTE_ID = 1;

function getFechaActualizacion() {
  return new Intl.DateTimeFormat('es-AR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());
}

export default function MiPerfil() {
  const [filtrosHistorial, setFiltrosHistorial] = useState({
    busqueda: '',
    estado: 'Todos',
  });

  const [modalCoberturaOpen, setModalCoberturaOpen] = useState(false);
  const [coberturaPerfil, setCoberturaPerfil] = useState(null);

  const {
    paciente,
    cargando: cargandoPaciente,
    error: errorPaciente,
  } = usePacienteDetalle(PACIENTE_ID);

  const {
    turnos: historialTurnos,
    cargando: cargandoHistorial,
  } = useHistorialTurnos(filtrosHistorial);

  useEffect(() => {
    if (!paciente) return;

    setCoberturaPerfil({
      obraSocial: paciente.obraSocial,
      plan: paciente.plan,
      estado: 'Activa',
      ultimaActualizacion: '12 de junio de 2024',
    });
  }, [paciente]);

  const handleCambiarCobertura = ({ obraSocial, plan }) => {
    setCoberturaPerfil((prev) => ({
      ...prev,
      obraSocial,
      plan,
      estado: 'Activa',
      ultimaActualizacion: getFechaActualizacion(),
    }));

    // Más adelante acá iría algo tipo:
    // actualizarCoberturaPaciente(PACIENTE_ID, { obraSocial, plan });
  };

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

      {!cargandoPaciente && !errorPaciente && paciente && coberturaPerfil && (
        <>
          <div className="home-grid2 perfil-grid">
            <PacienteCard
              nombre={paciente.nombre}
              dni={paciente.dni}
              fechaNacimiento={paciente.fechaNacimiento}
              edad={paciente.edad}
              obraSocial={coberturaPerfil.obraSocial}
              plan={coberturaPerfil.plan}
            />

            <CoberturaCard
              cobertura={coberturaPerfil}
              buttonLabel="Modificar"
              className="home-cov--perfil"
              onButtonClick={() => setModalCoberturaOpen(true)}
            />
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

          <CambiarCoberturaModal
            open={modalCoberturaOpen}
            onClose={() => setModalCoberturaOpen(false)}
            coberturaActual={coberturaPerfil}
            onConfirm={handleCambiarCobertura}
          />
        </>
      )}
    </div>
  );
}