import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import PageHeader from '../components/page-header/PageHeader';
import Button from '../components/button/Button';
import Card from '../components/card/Card';
import NotificacionCard from '../components/notificacion-card/NotificacionCard';
import TurnoDetalleModal from '../components/modals/turno-detalle-modal/TurnoDetalleModal';
import Paginacion from '../components/paginacion/Paginacion';
import '../styles/pages/Notificaciones.css';

export default function Notificaciones({ variant = 'paciente' }) {
  const {
    notificaciones,
    cargando,
    marcarComoLeida,
    page,
    setPage,
    totalPages,
    tipoFiltro,
    setTipoFiltro
  } = useOutletContext();

  const [detalleTurnoId, setDetalleTurnoId] = useState(null);

  const handleTabChange = (tipo) => {
    if (tipo !== tipoFiltro) {
      setTipoFiltro(tipo);
      setPage(1);
    }
  };

  return (
    <div>
      <PageHeader
        title="Notificaciones"
        subtitle="Mensajes importantes y recordatorios."
      />

      <div className="notificaciones-container">
        <div className="notificaciones-tabs" role="group" aria-label="Filtrar notificaciones">
          <Button
            variant={tipoFiltro === 'nuevas' ? 'primary' : 'ghost'}
            aria-pressed={tipoFiltro === 'nuevas'}
            onClick={() => handleTabChange('nuevas')}
          >
            Nuevas
          </Button>
          <Button
            variant={tipoFiltro === 'leidas' ? 'primary' : 'ghost'}
            aria-pressed={tipoFiltro === 'leidas'}
            onClick={() => handleTabChange('leidas')}
          >
            Leídas
          </Button>
        </div>

        <div className="notificaciones-list" aria-live="polite">
          {cargando ? (
            <Card className="notificaciones-feedback">
              Cargando notificaciones...
            </Card>
          ) : notificaciones.length > 0 ? (
            <>
              {notificaciones.map((notif) => (
                <NotificacionCard
                  key={notif.id}
                  notificacion={notif}
                  onMarcarLeida={marcarComoLeida}
                  onVerDetalle={(turnoId) => setDetalleTurnoId(turnoId)}
                />
              ))}
              
              <Paginacion
                paginaActual={page}
                totalPaginas={totalPages}
                onAnterior={() => setPage((p) => Math.max(1, p - 1))}
                onSiguiente={() => setPage((p) => Math.min(totalPages, p + 1))}
              />
            </>
          ) : (
            <Card className="notificaciones-empty">
              {tipoFiltro === 'nuevas'
                ? 'No tenés notificaciones nuevas.'
                : 'No tenés notificaciones leídas.'}
            </Card>
          )}
        </div>
      </div>

      <TurnoDetalleModal
        open={Boolean(detalleTurnoId)}
        onClose={() => setDetalleTurnoId(null)}
        turnoId={detalleTurnoId}
        variant={variant}
      />
    </div>
  );
}
