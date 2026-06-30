import { useState } from 'react';

import PageHeader from '../components/page-header/PageHeader';
import PacienteCard from '../components/paciente-card/PacienteCard';
import CoberturaCard from '../components/home-paciente/CoberturaCard';
import PanelTurnos from '../components/panel-turnos/PanelTurnos';
import Card from '../components/card/Card';
import CambiarCoberturaModal from '../components/modals/cambiar-cobertura-modal/CambiarCoberturaModal';

import usePerfilPaciente from '../hooks/usePerfilPaciente';

import '../styles/pages/MiPerfil.css';

const FILTROS_INICIALES = {
  busqueda: '',
  estado: 'Todos',
  fecha: '',
};

export default function MiPerfil() {
  const [filtrosHistorial, setFiltrosHistorial] = useState(FILTROS_INICIALES);
  const [modalCoberturaOpen, setModalCoberturaOpen] = useState(false);

  const {
    paciente,
    cargando,
    error,
    historial,
    cargandoHistorial,
    actualizarCobertura,
  } = usePerfilPaciente(filtrosHistorial);

  const cambiarFiltro = (nombre, valor) =>
    setFiltrosHistorial((prev) => ({ ...prev, [nombre]: valor }));

  const cobertura = paciente && {
    obraSocial: paciente.obraSocial || 'Sin obra social',
    plan: paciente.plan || 'Sin plan',
    estado: paciente.plan ? 'Activa' : 'Sin cobertura',
  };

  return (
    <div className="home">
      <PageHeader
        title="Mi perfil"
        subtitle="Actualizá tus datos personales y de cobertura."
      />

      {cargando && (
        <Card style={{ padding: 24, color: 'var(--sm-fg-3)' }}>
          Cargando tu perfil...
        </Card>
      )}

      {error && !cargando && (
        <Card style={{ padding: 24, color: 'var(--sm-danger-fg)' }}>
          No pudimos cargar tu perfil.
        </Card>
      )}

      {!cargando && !error && paciente && (
        <>
          <div className="home-grid2 perfil-grid">
            <PacienteCard
              nombre={paciente.nombre}
              dni={paciente.dni}
              fechaNacimiento={paciente.fechaNacimiento}
              edad={paciente.edad}
              obraSocial={cobertura.obraSocial}
              plan={cobertura.plan}
            />

            <CoberturaCard
              cobertura={cobertura}
              buttonLabel="Modificar"
              className="home-cov--perfil"
              onButtonClick={() => setModalCoberturaOpen(true)}
            />
          </div>

          <PanelTurnos
            titulo="Historial de turnos"
            descripcion="Consultá todos tus turnos pasados y confirmados."
            turnos={historial}
            cargando={cargandoHistorial}
            busqueda={filtrosHistorial.busqueda}
            onBusquedaChange={(valor) => cambiarFiltro('busqueda', valor)}
            estado={filtrosHistorial.estado}
            onEstadoChange={(valor) => cambiarFiltro('estado', valor)}
            fechaFiltro={filtrosHistorial.fecha}
            onFechaFiltroChange={(valor) => cambiarFiltro('fecha', valor)}
          />

          <CambiarCoberturaModal
            open={modalCoberturaOpen}
            onClose={() => setModalCoberturaOpen(false)}
            coberturaActual={cobertura}
            onConfirm={actualizarCobertura}
          />
        </>
      )}
    </div>
  );
}
