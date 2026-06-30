import { useEffect, useState } from 'react';

import PageHeader from '../components/page-header/PageHeader';
import Card from '../components/card/Card';
import ToastMessage from '../components/toast-message/ToastMessage';
import CancelarTurnoModal from '../components/modals/cancelar-turno-modal/CancelarTurnoModal';
import ReprogramarModal from '../components/modals/reprogramar-modal/ReprogramarModal';
import TurnoDetalleModal from '../components/modals/turno-detalle-modal/TurnoDetalleModal';
import useConfirmModal from '../hooks/useConfirmModal';

import ProximoTurnoCard from '../components/home-paciente/ProximoTurnoCard';
import CoberturaCard from '../components/home-paciente/CoberturaCard';
import QuickActionCard from '../components/home-paciente/QuickActionCard';
import NotificacionItem from '../components/home-paciente/NotificacionItem';

import useHomeDashboard from '../hooks/useHomeDashboard';
import { useSession } from '../contexts/SessionContext';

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
  const { user } = useSession() || {};
  const [isReprogramarOpen, setIsReprogramarOpen] = useState(false);
  const [detalleTurnoId, setDetalleTurnoId] = useState(null);
  const [toast, setToast] = useState('');
  const cancelModal = useConfirmModal();

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(''), 2500);
    return () => clearTimeout(timer);
  }, [toast]);
  const {
    cargando,
    error,
    proximoTurno,
    cobertura,
    notificaciones,
    cancelarTurno,
    reprogramarTurno,
  } = useHomeDashboard();

  return (
    <div className="home">
      {toast && <ToastMessage message={toast} />}
      <PageHeader
        title={
          <>
            Hola, {user?.nombre || 'paciente'}{' '}
            <span className="home-wave" aria-hidden="true">👋</span>
          </>
        }
        subtitle="Gestioná tus turnos, revisá tu cobertura y encontrá profesionales disponibles."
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

          <Card className="home-tcard">
            <div className="home-tcard__head">
              <div className="home-sec-title">Notificaciones recientes</div>
            </div>

            <div className="home-notif">
              {notificaciones.map((notificacion) => (
                <NotificacionItem
                  key={notificacion.id}
                  notificacion={notificacion}
                  onVerDetalle={(turnoId) => setDetalleTurnoId(turnoId)}
                />
              ))}
            </div>
          </Card>

          <ReprogramarModal
            open={isReprogramarOpen}
            onClose={() => setIsReprogramarOpen(false)}
            turno={proximoTurno}
            onConfirmar={(nuevaFechaHora) =>
              reprogramarTurno(proximoTurno?.id, nuevaFechaHora).then((res) => {
                setToast('Turno reprogramado exitosamente');
                return res;
              })
            }
          />

          <CancelarTurnoModal
            open={cancelModal.isOpen}
            onClose={cancelModal.closeModal}
            onConfirmar={(motivo) =>
              cancelarTurno(cancelModal.context?.id, motivo).then((res) => {
                setToast('Turno cancelado exitosamente');
                return res;
              })
            }
          />

          <TurnoDetalleModal
            open={Boolean(detalleTurnoId)}
            onClose={() => setDetalleTurnoId(null)}
            turnoId={detalleTurnoId}
            variant="paciente"
          />
        </>
      )}
    </div>
  );
}
