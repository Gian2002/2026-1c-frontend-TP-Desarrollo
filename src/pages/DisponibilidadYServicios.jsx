import PageHeader from '../components/page-header/PageHeader';

import ResumenMedicoCard        from '../components/disponibilidad/ResumenMedicoCard';
import EstadisticasCard         from '../components/disponibilidad/EstadisticasCard';
import DisponibilidadMedicaCard from '../components/disponibilidad/DisponibilidadMedicaCard';
import GestionServiciosCard     from '../components/disponibilidad/GestionServiciosCard';

import useDisponibilidad from '../hooks/useDisponibilidad';

import '../styles/pages/DisponibilidadYServicios.css';

export default function DisponibilidadYServicios() {
  const {
    medico,
    disponibilidadFiltrada,
    serviciosFiltrados,
    tabDisponibilidad,
    setTabDisponibilidad,
    tabServicios,
    setTabServicios,
    eliminarDisponibilidad,
    eliminarServicio,
    stats,
  } = useDisponibilidad();

  return (
    <main>
      <PageHeader
        title="Disponibilidad y servicios"
        subtitle="Gestioná tu agenda semanal, las sedes donde atendés y los servicios que ofrecés."
      />

      <div className="disponibilidad-header">
        <ResumenMedicoCard medico={medico} />
        <EstadisticasCard stats={stats} />
      </div>

      <div className="disponibilidad">
        <DisponibilidadMedicaCard
          disponibilidad={disponibilidadFiltrada}
          tabActivo={tabDisponibilidad}
          onCambiarTab={setTabDisponibilidad}
          onAgregar={() => console.log('Agregar disponibilidad')}
          onEditar={(row) => console.log('Editar', row)}
          onEliminar={eliminarDisponibilidad}
        />

        <GestionServiciosCard
          servicios={serviciosFiltrados}
          tabActivo={tabServicios}
          onCambiarTab={setTabServicios}
          onAgregar={() => console.log('Agregar servicio')}
          onEditar={(serv) => console.log('Editar', serv)}
          onEliminar={eliminarServicio}
        />
      </div>
    </main>
  );
}