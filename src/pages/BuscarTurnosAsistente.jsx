import { useCallback, useEffect, useMemo, useState } from 'react';

import PageHeader from '../components/page-header/PageHeader';
import Card from '../components/card/Card';
import Button from '../components/button/Button';
import Select from '../components/form/Select';
import Icon from '../components/icon/Icon';
import Modal from '../components/modals/modal/Modal';

import SelectorPaciente from '../components/busqueda/SelectorPaciente';
import AsistenteBusqueda, { SELECCION_INICIAL } from '../components/busqueda/AsistenteBusqueda';
import TurnoSlotCard from '../components/busqueda/TurnoSlotCard';
import PaginadorTurnos from '../components/busqueda/PaginadorTurnos';
import BarraCarrito from '../components/busqueda/BarraCarrito';
import DialogoSeleccionTurno from '../components/busqueda/DialogoSeleccionTurno';
import ResumenReserva from '../components/busqueda/ResumenReserva';

import useCatalogos from '../hooks/useCatalogos';
import useBusquedaTurnos from '../hooks/useBusquedaTurnos';
import useCarritoTurnos from '../hooks/useCarritoTurnos';
import { claveSlot } from '../utils/turnosDisponibles';

import '../styles/pages/BuscarTurnosAsistente.css';

const PAGE_SIZE = 8;

const ORDEN_OPTIONS = [
  { value: 'fecha|asc', label: 'Más próximos primero' },
  { value: 'costo|asc', label: 'Menor costo' },
  { value: 'costo|desc', label: 'Mayor costo' },
];

function aCriterios(sel) {
  const esEsp = sel.servicioValue.startsWith('esp:');
  const esPra = sel.servicioValue.startsWith('pra:');
  return {
    sedeId: sel.sedeId,
    medicoId: sel.medicoId,
    especialidadId: esEsp ? sel.servicioValue.slice(4) : '',
    practicaId: esPra ? sel.servicioValue.slice(4) : '',
    fechaDesde: sel.fechaDesde,
    fechaHasta: sel.fechaHasta,
  };
}

export default function BuscarTurnosAsistente() {
  const catalogos = useCatalogos();
  const busqueda = useBusquedaTurnos();
  const carrito = useCarritoTurnos();

  const [pacienteId, setPacienteId] = useState('');
  const [fase, setFase] = useState('asistente');
  const [seleccionInicial, setSeleccionInicial] = useState(SELECCION_INICIAL);
  const [ultimaSeleccion, setUltimaSeleccion] = useState(null);
  const [criterios, setCriterios] = useState(null);
  const [orden, setOrden] = useState({ ordenarPor: 'fecha', direccion: 'asc' });
  const [page, setPage] = useState(1);

  const [turnoElegido, setTurnoElegido] = useState(null);
  const [confirmando, setConfirmando] = useState(false);
  const [resumen, setResumen] = useState(null);

  const ejecutar = useCallback(
    (crit, ord, pg) => {
      if (!pacienteId || !crit) return;
      busqueda.buscar({
        pacienteId,
        ...crit,
        ordenarPor: ord.ordenarPor,
        direccion: ord.direccion,
        page: pg,
        pageSize: PAGE_SIZE,
      });
    },
    [busqueda, pacienteId]
  );

  // Primer paciente por defecto.
  useEffect(() => {
    if (!pacienteId && catalogos.pacientes.length) {
      setPacienteId(catalogos.pacientes[0].id);
    }
  }, [catalogos.pacientes, pacienteId]);

  // Si cambia el paciente mientras se ven resultados, refrescar (cobertura/costos dependen del plan).
  useEffect(() => {
    if (fase === 'resultados' && criterios) ejecutar(criterios, orden, page);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pacienteId]);

  const handleBuscar = (sel) => {
    const crit = aCriterios(sel);
    setUltimaSeleccion(sel);
    setCriterios(crit);
    setPage(1);
    setFase('resultados');
    ejecutar(crit, orden, 1);
  };

  const volverAsistenteFresh = () => {
    setSeleccionInicial(SELECCION_INICIAL);
    setFase('asistente');
  };

  const handleModificar = () => {
    setSeleccionInicial(ultimaSeleccion || SELECCION_INICIAL);
    setFase('asistente');
  };

  const handleOrden = (e) => {
    const [ordenarPor, direccion] = e.target.value.split('|');
    const nuevoOrden = { ordenarPor, direccion };
    setOrden(nuevoOrden);
    setPage(1);
    ejecutar(criterios, nuevoOrden, 1);
  };

  const handlePagina = (n) => {
    setPage(n);
    ejecutar(criterios, orden, n);
  };

  const handleSeleccionar = (item) => setTurnoElegido(item);
  const handleCerrarDialogo = () => setTurnoElegido(null);

  const handleGuardar = () => {
    if (turnoElegido) carrito.agregar(turnoElegido);
    setTurnoElegido(null);
    volverAsistenteFresh();
  };

  // Confirma una lista de turnos y muestra el resumen por turno.
  const confirmarLista = (lista) => {
    setConfirmando(true);
    carrito.confirmarItems(lista, pacienteId).then((detalle) => {
      setConfirmando(false);
      setTurnoElegido(null);
      setResumen(detalle);
      volverAsistenteFresh();
    });
  };

  const handleConfirmarSolo = () => turnoElegido && confirmarLista([turnoElegido]);

  const handleConfirmarTodos = () => {
    if (!turnoElegido) return;
    const otros = carrito.items.filter((i) => i.claveSlot !== turnoElegido.claveSlot);
    confirmarLista([turnoElegido, ...otros]);
  };

  // Chips de resumen de la búsqueda actual.
  const criteriosChips = useMemo(() => {
    if (!ultimaSeleccion) return [];
    const sede =
      catalogos.sedes.find((s) => s.id === ultimaSeleccion.sedeId)?.nombre || 'Cualquier sede';
    const medico =
      catalogos.medicos.find((m) => m.id === ultimaSeleccion.medicoId)?.nombre || 'Cualquier médico';
    let servicio = 'Cualquier servicio';
    if (ultimaSeleccion.servicioValue.startsWith('esp:')) {
      const id = ultimaSeleccion.servicioValue.slice(4);
      servicio = catalogos.especialidades.find((e) => e.id === id)?.nombre || 'Especialidad';
    } else if (ultimaSeleccion.servicioValue.startsWith('pra:')) {
      const id = ultimaSeleccion.servicioValue.slice(4);
      servicio = catalogos.practicas.find((p) => p.id === id)?.nombre || 'Práctica';
    }
    const fechas =
      ultimaSeleccion.fechaDesde || ultimaSeleccion.fechaHasta
        ? `${ultimaSeleccion.fechaDesde || '…'} → ${ultimaSeleccion.fechaHasta || '…'}`
        : 'Cualquier fecha';
    return [
      { icon: 'mapPin', texto: sede },
      { icon: 'tag', texto: servicio },
      { icon: 'user', texto: medico },
      { icon: 'calendar', texto: fechas },
    ];
  }, [ultimaSeleccion, catalogos]);

  const totalPaginas = busqueda.paginacion?.totalPaginas ?? 0;
  const totalResultados = busqueda.paginacion?.totalResultados ?? busqueda.resultados.length;
  const sinPacientes = !catalogos.cargando && catalogos.pacientes.length === 0;

  return (
    <div className={`buscar-asistente${carrito.count > 0 ? ' buscar-asistente--con-carrito' : ''}`}>
      <PageHeader
        title="Buscar turnos"
        subtitle="Te guiamos paso a paso para encontrar el turno justo."
        actions={
          <SelectorPaciente
            pacientes={catalogos.pacientes}
            value={pacienteId}
            onChange={setPacienteId}
            cargando={catalogos.cargando}
          />
        }
      />

      {sinPacientes ? (
        <Card className="buscar-asistente__feedback buscar-asistente__feedback--error">
          <Icon name="alertTriangle" size={20} />
          Parece que hay un problema de conexión. Verificá tu conexión a internet e intenta de nuevo.
        </Card>
      ) : fase === 'asistente' ? (
        <AsistenteBusqueda
          catalogos={catalogos}
          valorInicial={seleccionInicial}
          onBuscar={handleBuscar}
        />
      ) : (
        <div className="buscar-asistente__resultados">
          <Card className="buscar-asistente__resumen">
            <div className="buscar-asistente__chips">
              {criteriosChips.map((c) => (
                <span key={c.icon} className="buscar-asistente__chip">
                  <Icon name={c.icon} size={14} />
                  {c.texto}
                </span>
              ))}
            </div>
            <Button variant="secondary" iconLeft="sliders" onClick={handleModificar}>
              Modificar búsqueda
            </Button>
          </Card>

          <Card className="buscar-asistente__resbar">
            <span className="buscar-asistente__count">
              {busqueda.cargando
                ? 'Buscando turnos...'
                : `${totalResultados} turno${totalResultados !== 1 ? 's' : ''} disponible${
                    totalResultados !== 1 ? 's' : ''
                  }`}
            </span>
            <Select
              className="buscar-asistente__orden"
              options={ORDEN_OPTIONS}
              value={`${orden.ordenarPor}|${orden.direccion}`}
              onChange={handleOrden}
            />
          </Card>

          {busqueda.error && (
            <Card className="buscar-asistente__feedback buscar-asistente__feedback--error">
              <Icon name="alertTriangle" size={20} />
              <span>{busqueda.error}</span>
              <Button variant="secondary" onClick={() => ejecutar(criterios, orden, page)}>
                Reintentar
              </Button>
            </Card>
          )}

          {busqueda.cargando && (
            <Card className="buscar-asistente__feedback buscar-asistente__feedback--loading">
              <Icon name="loader" size={20} />
              Buscando turnos disponibles...
            </Card>
          )}

          {!busqueda.error && !busqueda.cargando && busqueda.resultados.length === 0 && (
            <Card className="buscar-asistente__feedback">
              No hay turnos disponibles para esa combinación. Probá "Modificar búsqueda" para ampliar
              los criterios.
            </Card>
          )}

          {!busqueda.error && !busqueda.cargando &&
            busqueda.resultados.map((slot) => {
              const clave = claveSlot(slot);
              return (
                <TurnoSlotCard
                  key={clave}
                  slot={slot}
                  enCarrito={carrito.contiene(clave)}
                  onSeleccionar={handleSeleccionar}
                  onQuitar={carrito.quitar}
                />
              );
            })}

          <PaginadorTurnos page={page} totalPaginas={totalPaginas} onCambiar={handlePagina} />
        </div>
      )}

      <DialogoSeleccionTurno
        turno={turnoElegido}
        itemsCarrito={carrito.items}
        confirmando={confirmando}
        onCerrar={handleCerrarDialogo}
        onGuardar={handleGuardar}
        onConfirmarSolo={handleConfirmarSolo}
        onConfirmarTodos={handleConfirmarTodos}
      />

      <BarraCarrito carrito={carrito} pacienteId={pacienteId} />

      <Modal
        open={!!resumen}
        onClose={() => setResumen(null)}
        title="Resultado de la reserva"
        footer={
          <Button variant="primary" onClick={() => setResumen(null)}>
            Entendido
          </Button>
        }
      >
        <ResumenReserva detalle={resumen || []} />
      </Modal>
    </div>
  );
}
