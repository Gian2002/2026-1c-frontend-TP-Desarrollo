import { useState } from 'react';

import PageHeader from '../components/page-header/PageHeader';

import ResumenMedicoCard          from '../components/disponibilidad/ResumenMedicoCard';
import EstadisticasCard           from '../components/disponibilidad/EstadisticasCard';
import DisponibilidadMedicaCard   from '../components/disponibilidad/DisponibilidadMedicaCard';
import GestionServiciosCard       from '../components/disponibilidad/GestionServiciosCard';
import AgregarDisponibilidadModal from '../components/modals/agregar-disponibilidad-modal/AgregarDisponibilidadModal';
import AgregarServicioModal       from '../components/modals/agregar-servicio-modal/AgregarServicioModal';

import useDisponibilidad from '../hooks/useDisponibilidad';

import '../styles/pages/DisponibilidadYServicios.css';

export default function DisponibilidadYServicios() {
  const [modalDisp,     setModalDisp]     = useState(null);
  const [modalServicio, setModalServicio] = useState(null);

  const {
    medico,
    disponibilidadFiltrada,
    serviciosFiltrados,
    tabDisponibilidad,
    setTabDisponibilidad,
    tabServicios,
    setTabServicios,
    eliminarDisponibilidad,
    agregarDisponibilidad,
    editarDisponibilidad,
    eliminarServicio,
    agregarServicio,
    editarServicio,
    stats,
    sedesDisponibles,
    serviciosNombres,
  } = useDisponibilidad();

  const modoEditarDisp = modalDisp !== null && modalDisp !== 'agregar';
  const dispAEditar    = modoEditarDisp ? modalDisp : null;
  const handleConfirmarDisp = modoEditarDisp
    ? (datos) => editarDisponibilidad(modalDisp.id, datos)
    : agregarDisponibilidad;

  const modoEditarServ  = modalServicio !== null && modalServicio !== 'agregar';
  const servAEditar     = modoEditarServ ? modalServicio : null;
  const handleConfirmarServ = modoEditarServ
    ? (datos) => editarServicio(modalServicio.id, datos)
    : agregarServicio;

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
          onAgregar={() => setModalDisp('agregar')}
          onEditar={(row) => setModalDisp(row)}
          onEliminar={eliminarDisponibilidad}
        />

        <GestionServiciosCard
          servicios={serviciosFiltrados}
          tabActivo={tabServicios}
          onCambiarTab={setTabServicios}
          onAgregar={() => setModalServicio('agregar')}
          onEditar={(serv) => setModalServicio(serv)}
          onEliminar={eliminarServicio}
        />
      </div>

      <AgregarDisponibilidadModal
        open={modalDisp !== null}
        onClose={() => setModalDisp(null)}
        onConfirm={handleConfirmarDisp}
        disponibilidadAEditar={dispAEditar}
        sedes={sedesDisponibles}
        servicios={serviciosNombres}
      />

      <AgregarServicioModal
        open={modalServicio !== null}
        onClose={() => setModalServicio(null)}
        onConfirm={handleConfirmarServ}
        servicioAEditar={servAEditar}
        sedes={sedesDisponibles}
      />
    </main>
  );
}