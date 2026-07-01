import { useState } from 'react';

import PageHeader from '../components/page-header/PageHeader';

import ResumenMedicoCard          from '../components/disponibilidad/ResumenMedicoCard';
import EstadisticasCard           from '../components/disponibilidad/EstadisticasCard';
import DisponibilidadMedicaCard   from '../components/disponibilidad/DisponibilidadMedicaCard';
import GestionServiciosCard       from '../components/disponibilidad/GestionServiciosCard';
import GestionSedesCard           from '../components/disponibilidad/GestionSedesCard';
import AgregarDisponibilidadModal from '../components/modals/agregar-disponibilidad-modal/AgregarDisponibilidadModal';
import AgregarServicioModal       from '../components/modals/agregar-servicio-modal/AgregarServicioModal';
import AgregarSedeModal           from '../components/modals/agregar-sede-modal/AgregarSedeModal';
import Card from '../components/card/Card';

import useDisponibilidad from '../hooks/useDisponibilidad';

import '../styles/pages/DisponibilidadYServicios.css';

export default function DisponibilidadYServicios() {
  const [modalDisp,     setModalDisp]     = useState(null);
  const [modalServicio, setModalServicio] = useState(false);
  const [modalSede,     setModalSede]     = useState(false);

  const {
    medico,
    cargando,
    error,
    disponibilidad,
    servicios,
    serviciosFiltrados,
    tabServicios,
    setTabServicios,
    eliminarDisponibilidad,
    agregarDisponibilidad,
    editarDisponibilidad,
    eliminarServicio,
    agregarServicio,
    agregarSede,
    eliminarSede,
    stats,
    sedes,
    sedesDisponiblesParaAgregar,
    sedesEnUso,
    serviciosDisponiblesParaAgregar,
  } = useDisponibilidad();

  const modoEditarDisp = modalDisp !== null && modalDisp !== 'agregar';
  const dispAEditar    = modoEditarDisp ? modalDisp : null;
  const handleConfirmarDisp = modoEditarDisp
    ? (datosNuevos) => editarDisponibilidad(modalDisp, datosNuevos)
    : agregarDisponibilidad;

  if (cargando) {
    return (
      <main>
        <PageHeader
          title="Disponibilidad y servicios"
          subtitle="Gestioná tu agenda semanal, las sedes donde atendés y los servicios que ofrecés."
        />
        <Card className="turnos-feedback">
          Cargando disponibilidad y servicios...
        </Card>
      </main>
    );
  }

  if (error) {
    return (
      <main>
        <PageHeader
          title="Disponibilidad y servicios"
          subtitle="Gestioná tu agenda semanal, las sedes donde atendés y los servicios que ofrecés."
        />
        <Card className="turnos-feedback turnos-feedback--error">
          {error}
        </Card>
      </main>
    );
  }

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
          disponibilidad={disponibilidad}
          onAgregar={() => setModalDisp('agregar')}
          onEditar={(bloque) => setModalDisp(bloque)}
          onEliminar={eliminarDisponibilidad}
        />

        <GestionSedesCard
          sedes={sedes}
          sedesEnUso={sedesEnUso}
          onAgregar={() => setModalSede(true)}
          onEliminar={eliminarSede}
        />

        <GestionServiciosCard
          servicios={serviciosFiltrados}
          tabActivo={tabServicios}
          onCambiarTab={setTabServicios}
          onAgregar={() => setModalServicio(true)}
          onEliminar={eliminarServicio}
        />
      </div>

      <AgregarDisponibilidadModal
        open={modalDisp !== null}
        onClose={() => setModalDisp(null)}
        onConfirm={handleConfirmarDisp}
        disponibilidadAEditar={dispAEditar}
        sedes={sedes}
        servicios={servicios}
      />

      <AgregarServicioModal
        open={modalServicio}
        onClose={() => setModalServicio(false)}
        onConfirm={agregarServicio}
        servicios={serviciosDisponiblesParaAgregar}
      />

      <AgregarSedeModal
        open={modalSede}
        onClose={() => setModalSede(false)}
        onConfirm={agregarSede}
        sedes={sedesDisponiblesParaAgregar}
      />
    </main>
  );
}