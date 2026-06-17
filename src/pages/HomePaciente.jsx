import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import PageHeader from '../components/page-header/PageHeader';
import Button from '../components/button/Button';
import Card from '../components/card/Card';
import Icon from '../components/icon/Icon';
import ConfirmModal from '../components/modals/confirm-modal/ConfirmModal';
import ReprogramarModal from '../components/modals/reprogramar-modal/ReprogramarModal';
import useConfirmModal from '../hooks/useConfirmModal';

import ProximoTurnoCard from '../components/home/ProximoTurnoCard';
import CoberturaCard from '../components/home/CoberturaCard';
import QuickActionCard from '../components/home/QuickActionCard';
import TablaProximosTurnos from '../components/home/TablaProximosTurnos';
import NotificacionItem from '../components/home/NotificacionItem';

import useHomeDashboard from '../hooks/useHomeDashboard';

import '../styles/pages/HomePaciente.css';

const QUICK_ACTIONS = [
  {
    icon: 'search',
    titulo: 'Buscar turno',
    texto: 'Encontrá profesionales y horarios disponibles.',
    accion: 'Buscar ahora',
    to: '/paciente/buscar',
  },
  {
    icon: 'calendarCheck',
    titulo: 'Mis turnos',
    texto: 'Gestioná y consultá tus turnos.',
    accion: 'Ver mis turnos',
    to: '/paciente/turnos',
  },
  {
    icon: 'bell',
    titulo: 'Notificaciones',
    texto: 'Revisá mensajes importantes y recordatorios.',
    accion: 'Ver notificaciones',
    to: '/paciente/notificaciones',
    badge: 2,
  },
  {
    icon: 'user',
    titulo: 'Mi perfil',
    texto: 'Actualizá tus datos personales y médicos.',
    accion: 'Ir a mi perfil',
    to: '/paciente/perfil',
  },
];

export default function HomePaciente() {
  const navigate = useNavigate();
  const [isReprogramarOpen, setIsReprogramarOpen] = useState(false);
  const cancelModal = useConfirmModal();
  const {
    cargando,
    error,
    proximoTurno,
    cobertura,
    proximosTurnos,
    notificaciones,
    cancelarTurno,
  } = useHomeDashboard();

  return (
    <div className="home">
      <PageHeader
        title={
          <>
            Hola, Juan <span className="home-wave" aria-hidden="true">👋</span>
          </>
        }
        subtitle="Gestioná tus turnos, revisá tu cobertura y encontrá profesionales disponibles."
        actions={
          <Button
            variant="primary"
            iconLeft="search"
            onClick={() => navigate('/paciente/buscar')}
          >
            Buscar nuevo turno
          </Button>
        }
      />

      {cargando && (
        <Card style={{ padding: 24, color: 'var(--sm-fg-3)' }}>
          Cargando tu inicio...
        </Card>
      )}

      {error && (
        <Card style={{ padding: 24, color: 'var(--sm-danger-fg)' }}>
          No pudimos cargar tu inicio.
        </Card>
      )}

      {!cargando && !error && (
        <>
          <div className="home-grid2">
            <ProximoTurnoCard
              turno={proximoTurno}
              onChangeTurno={() => setIsReprogramarOpen(true)}
              onCancelTurno={() => cancelModal.openModal(proximoTurno)}
            />
            <CoberturaCard cobertura={cobertura} />
          </div>

          <div className="home-quick">
            {QUICK_ACTIONS.map((action) => (
              <QuickActionCard key={action.titulo} {...action} />
            ))}
          </div>

          <TablaProximosTurnos turnos={proximosTurnos} />

          <Card className="home-tcard">
            <div className="home-tcard__head">
              <div className="home-sec-title">Notificaciones recientes</div>
              <Link to="/paciente/notificaciones" className="home-link">
                Ver todas <Icon name="arrowRight" size={14} />
              </Link>
            </div>

            <div className="home-notif">
              {notificaciones.map((notificacion) => (
                <NotificacionItem
                  key={notificacion.id}
                  notificacion={notificacion}
                />
              ))}
            </div>
          </Card>

          <ReprogramarModal
            open={isReprogramarOpen}
            onClose={() => setIsReprogramarOpen(false)}
            turno={proximoTurno}
            onConfirmarReprogramacion={() => setIsReprogramarOpen(false)}
          />

          <ConfirmModal
            open={cancelModal.isOpen}
            onClose={cancelModal.closeModal}
            onConfirm={() => {
              if (cancelModal.context?.id) {
                cancelarTurno(cancelModal.context.id);
              }
              cancelModal.closeModal();
            }}
            title="Cancelar turno"
            message="¿Estás seguro de que querés cancelar este turno?"
            confirmLabel="Sí, cancelar"
            cancelLabel="Volver"
          />
        </>
      )}
    </div>
  );
}
