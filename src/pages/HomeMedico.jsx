import { useNavigate } from 'react-router-dom';

import PageHeader from '../components/page-header/PageHeader';

import PerfilCard              from '../components/home-medico/PerfilCard';
import SedesCard               from '../components/home-medico/SedesCard';
import ResumenCards            from '../components/home-medico/ResumenCards';
import AgendaSemanalCard       from '../components/home-medico/AgendaSemanalCard';
import ProximosTurnosMedicoCard from '../components/home-medico/ProximosTurnosMedicoCard';

import useHomeMedico from '../hooks/useHomeMedico';

import '../styles/pages/HomeMedico.css';

export default function HomeMedico() {
  const navigate = useNavigate();
  const {
    cargando,
    error,
    medico,
    sedes,
    especialidades,
    practicas,
    agendaSemanal,
    turnosHoy,
    resumen,
  } = useHomeMedico();

  if (cargando) {
    return (
      <main>
        <PageHeader
          title="Perfil del profesional"
          subtitle="Consultá tu información, sedes de atención, especialidades y agenda del día."
        />
        <p className="sm-loading-text">Cargando perfil...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main>
        <PageHeader
          title="Perfil del profesional"
          subtitle="Consultá tu información, sedes de atención, especialidades y agenda del día."
        />
        <p className="sm-error-text">{error}</p>
      </main>
    );
  }

  if (!medico) return null;

  return (
    <main>
      <PageHeader
        title="Perfil del profesional"
        subtitle="Consultá tu información, sedes de atención, especialidades y agenda del día."
      />

      <div className="home-medico">
        <div className="home-medico__top">
          <PerfilCard
            medico={medico}
            onGestionarDisponibilidad={() => navigate('/medico/disponibilidad')}
          />
          <SedesCard sedes={sedes} />
        </div>

        <ResumenCards
          especialidades={especialidades}
          practicas={practicas}
          resumen={resumen}
        />

        <AgendaSemanalCard agenda={agendaSemanal} />

        <ProximosTurnosMedicoCard
          turnosHoy={turnosHoy}
          onVerAgenda={() => navigate('/medico/turnos')}
        />
      </div>
    </main>
  );
}
