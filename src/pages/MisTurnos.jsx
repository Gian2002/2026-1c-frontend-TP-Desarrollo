import { useEffect, useState } from 'react';

import PageHeader from '../components/page-header/PageHeader';
import Card from '../components/card/Card';
import TurnosSection from '../components/turno-section/turnoSection';
import BarraFiltrosTurnos from '../components/barra-filtros-turnos/barraFiltroTurnos';
import ToastMessage from '../components/toast-message/ToastMessage';

import useMisTurnos from '../hooks/useMisTurnos';
import usePaginacion from '../hooks/usePaginacion';

import '../styles/pages/MisTurnos.css';

const TURNOS_POR_PAGINA = 3;

const FILTROS_INICIALES = {
  busqueda: '',
  estado: 'Todos',
  sede: 'Todos',
  especialidad: 'Todos',
  fecha: 'todos',
};

export default function MisTurnos({ variant = 'paciente' }) {
  const esMedico = variant === 'medico';

  const [filtros, setFiltros] = useState(FILTROS_INICIALES);
  const [toastMessage, setToastMessage] = useState('');

  function handleChangeFiltro(nombre, valor) {
    setFiltros((prev) => ({
      ...prev,
      [nombre]: valor,
    }));
  }

  const handleToast = (message) => {
    setToastMessage(message);
  };

  useEffect(() => {
    if (!toastMessage) return undefined;

    const timer = setTimeout(() => {
      setToastMessage('');
    }, 2500);

    return () => clearTimeout(timer);
  }, [toastMessage]);

  const {
    cargando,
    error,
    turnosHoy,
    turnosProximos,
    estadoOptions,
    sedeOptions,
    especialidadOptions,
    fechaOptions,
    reprogramarTurno,
    marcarTurnoRealizado,
    confirmarTurno,
  } = useMisTurnos({ filtros });

  const paginacionHoy = usePaginacion(
    turnosHoy,
    TURNOS_POR_PAGINA,
    [variant, turnosHoy, filtros]
  );

  const paginacionProximos = usePaginacion(
    turnosProximos,
    TURNOS_POR_PAGINA,
    [variant, turnosProximos, filtros]
  );

  return (
    <div>
      <PageHeader
        title={esMedico ? 'Agenda médica' : 'Mis turnos'}
        subtitle={
          esMedico
            ? 'Gestioná tus turnos del día, revisá pacientes y administrá cambios.'
            : 'Consultá, modificá o cancelá tus próximos turnos.'
        }
      />

      <div className="mis-turnos">
        {toastMessage && (
          <ToastMessage message={toastMessage} />
        )}
        <BarraFiltrosTurnos
          esMedico={esMedico}
          filtros={filtros}
          onChangeFiltro={handleChangeFiltro}
          estadoOptions={estadoOptions}
          sedeOptions={sedeOptions}
          especialidadOptions={especialidadOptions}
          fechaOptions={fechaOptions}
        />

        {cargando && (
          <Card className="turnos-feedback">
            Cargando turnos...
          </Card>
        )}

        {error && (
          <Card className="turnos-feedback turnos-feedback--error">
            No pudimos cargar los turnos.
          </Card>
        )}

        {!cargando && !error && (
          <>
            <TurnosSection
              title="Turnos de hoy"
              subtitle={
                esMedico
                  ? 'Priorizá la agenda diaria y los pacientes próximos a atender.'
                  : 'Tus turnos programados para el día de hoy.'
              }
              turnos={paginacionHoy.itemsPaginados}
              emptyText="No hay turnos para hoy."
              variant={variant}
              onReprogramarTurno={reprogramarTurno}
              onMarcarRealizado={marcarTurnoRealizado}
              onConfirmarTurno={confirmarTurno}
              onFeedback={handleToast}
            />

            {turnosHoy.length > TURNOS_POR_PAGINA && (
              <PaginacionTurnos
                paginaActual={paginacionHoy.paginaActual}
                totalPaginas={paginacionHoy.totalPaginas}
                onAnterior={paginacionHoy.irPaginaAnterior}
                onSiguiente={paginacionHoy.irPaginaSiguiente}
              />
            )}

            <TurnosSection
              title="Próximos turnos"
              subtitle={
                esMedico
                  ? 'Turnos programados para los próximos días.'
                  : 'Tus próximas consultas agendadas.'
              }
              turnos={paginacionProximos.itemsPaginados}
              emptyText="No hay próximos turnos."
              variant={variant}
              onReprogramarTurno={reprogramarTurno}
              onMarcarRealizado={marcarTurnoRealizado}
              onConfirmarTurno={confirmarTurno}
              onFeedback={handleToast}
            />

            {turnosProximos.length > TURNOS_POR_PAGINA && (
              <PaginacionTurnos
                paginaActual={paginacionProximos.paginaActual}
                totalPaginas={paginacionProximos.totalPaginas}
                onAnterior={paginacionProximos.irPaginaAnterior}
                onSiguiente={paginacionProximos.irPaginaSiguiente}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}

function PaginacionTurnos({
  paginaActual,
  totalPaginas,
  onAnterior,
  onSiguiente,
}) {
  return (
    <div className="turnos-pagination">
      <button
        type="button"
        onClick={onAnterior}
        disabled={paginaActual === 1}
      >
        Anterior
      </button>

      <span>
        Página {paginaActual} de {totalPaginas}
      </span>

      <button
        type="button"
        onClick={onSiguiente}
        disabled={paginaActual === totalPaginas}
      >
        Siguiente
      </button>
    </div>
  );
}