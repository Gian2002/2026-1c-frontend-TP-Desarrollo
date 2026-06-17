import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import PageHeader from '../components/page-header/PageHeader';
import Button from '../components/button/Button';
import Card from '../components/card/Card';
import NotificacionCard from '../components/notificacion-card/NotificacionCard';
import '../styles/pages/Notificaciones.css';

export default function Notificaciones({ variant = 'paciente' }) {
  const [vistaActual, setVistaActual] = useState('nuevas');
  const { notificaciones, cargando, marcarComoLeida } = useOutletContext();

  const notificacionesFiltradas = notificaciones.filter(
    (notif) => (vistaActual === 'nuevas' ? !notif.leida : notif.leida)
  );

  return (
    <div>
      <PageHeader
        title="Notificaciones"
        subtitle="Mensajes importantes y recordatorios."
      />

      <div className="notificaciones-container">
        <div className="notificaciones-tabs" role="group" aria-label="Filtrar notificaciones">
          <Button
            variant={vistaActual === 'nuevas' ? 'primary' : 'ghost'}
            aria-pressed={vistaActual === 'nuevas'}
            onClick={() => setVistaActual('nuevas')}
          >
            Nuevas
          </Button>
          <Button
            variant={vistaActual === 'leidas' ? 'primary' : 'ghost'}
            aria-pressed={vistaActual === 'leidas'}
            onClick={() => setVistaActual('leidas')}
          >
            Leídas
          </Button>
        </div>

        <div className="notificaciones-list" aria-live="polite">
          {cargando ? (
            <Card className="notificaciones-feedback">
              Cargando notificaciones...
            </Card>
          ) : notificacionesFiltradas.length > 0 ? (
            notificacionesFiltradas.map((notif) => (
              <NotificacionCard
                key={notif.id}
                notificacion={notif}
                onMarcarLeida={marcarComoLeida}
              />
            ))
          ) : (
            <Card className="notificaciones-empty">
              {vistaActual === 'nuevas'
                ? 'No tenés notificaciones nuevas.'
                : 'No tenés notificaciones leídas.'}
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
