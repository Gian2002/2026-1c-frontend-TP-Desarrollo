import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Mail, Phone, Clock, MapPin, MoveRight, User,
  Stethoscope, Activity, Video, BarChart3,
  ShieldCheck, Star, Monitor,
} from 'lucide-react';

import PageHeader from '../components/page-header/PageHeader';
import Card from '../components/card/Card';
import Pill from '../components/pill/Pill';
import Button from '../components/button/Button';

import { TURNOS_MOCK } from '../mocks/turnosMock';

import '../styles/pages/HomeMedico.css';

const MEDICO_MOCK = {
  nombre: 'Dra. Camila Torres',
  matricula: 'M.N. 145982',
  especialidades: ['Dermatología', 'Clínica médica', 'Cosmetología'],
  experiencia: '12 años de experiencia',
  modalidad: 'Atención presencial y virtual',
  email: 'camila.torres@sweetmedical.com',
  telefono: '11 4567 8901',
  duracionTurno: '30 min',
  turnosDisponibles: 18,
};

const SEDES_MOCK = [
  { nombre: 'Sede Centro',  direccion: 'Av. Corrientes 1124', dias: 'Lun, Mié y Vie', virtual: false },
  { nombre: 'Sede Palermo', direccion: 'Av. Santa Fe 2450',   dias: 'Mar y Jue',      virtual: false },
  { nombre: 'Teleconsulta', direccion: 'Atención virtual',    dias: 'Sábados',        virtual: true },
];

const ESPECIALIDADES_MOCK = ['Dermatología', 'Clínica médica', 'Cosmetología'];
const PRACTICAS_MOCK = ['Consulta dermatológica', 'Control dermatológico', 'Consulta inicial'];

const AGENDA_SEMANAL_MOCK = [
  { dia: 'Lunes',     horario: '09:00 a 13:00', sede: 'Sede Centro',  servicio: 'Dermatología' },
  { dia: 'Martes',    horario: '14:00 a 18:00', sede: 'Sede Palermo', servicio: 'Clínica médica' },
  { dia: 'Miércoles', horario: '09:00 a 13:00', sede: 'Sede Centro',  servicio: 'Consulta dermatológica' },
  { dia: 'Jueves',    horario: '14:00 a 18:00', sede: 'Sede Palermo', servicio: 'Dermatología' },
  { dia: 'Sábado',    horario: '09:00 a 12:00', sede: 'Teleconsulta', servicio: 'Seguimiento' },
];

const ESTADO_VARIANT = {
  Confirmado: 'success',
  Pendiente:  'warning',
  Cancelado:  'danger',
  Realizado:  'neutral',
};

const HOY = '03/06/2026';

export default function HomeMedico() {
  const navigate = useNavigate();

  const turnosMedico = useMemo(
    () => TURNOS_MOCK.filter((t) => t.medico.nombre === MEDICO_MOCK.nombre),
    []
  );

  const turnosHoy = useMemo(
    () => turnosMedico.filter((t) => t.fecha === HOY).slice(0, 3),
    [turnosMedico]
  );

  const resumen = useMemo(() => {
    const reservados = turnosMedico.filter(
      (t) => t.estado === 'Confirmado' || t.estado === 'Pendiente'
    ).length;
    const proximo = turnosHoy[0];
    return {
      disponibles: MEDICO_MOCK.turnosDisponibles,
      reservados,
      proximoTurno: proximo ? `Hoy, ${proximo.hora}` : 'Sin turnos',
    };
  }, [turnosMedico, turnosHoy]);

  return (
    <main>
      <PageHeader
        title="Perfil del profesional"
        subtitle="Consultá tu información, sedes de atención, especialidades y agenda del día."
      />

      <div className="home-medico">

        {/* Perfil + Sedes */}
        <div className="home-medico__top">
          <Card className="home-medico__perfil">
            <div className="home-medico__perfil-head">
              <div className="home-medico__avatar">{iniciales(MEDICO_MOCK.nombre)}</div>
              <div className="home-medico__perfil-id">
                <h2 className="sm-h2">{MEDICO_MOCK.nombre}</h2>
                <p className="home-medico__perfil-esp sm-muted">
                  {MEDICO_MOCK.especialidades.join(' · ')}
                </p>
                <div className="home-medico__perfil-meta">
                  <span><ShieldCheck size={15} /> {MEDICO_MOCK.matricula}</span>
                  <span><Star size={15} /> {MEDICO_MOCK.experiencia}</span>
                  <span><Monitor size={15} /> {MEDICO_MOCK.modalidad}</span>
                </div>
                <div className="home-medico__perfil-badge">
                  <Pill variant="success">Disponible esta semana</Pill>
                </div>
              </div>
            </div>

            <div className="home-medico__perfil-datos">
              <p><Mail size={15} /> {MEDICO_MOCK.email}</p>
              <p><Phone size={15} /> {MEDICO_MOCK.telefono}</p>
              <p><Clock size={15} /> Duración promedio del turno: {MEDICO_MOCK.duracionTurno}</p>
            </div>

            <Button
              variant="primary"
              iconLeft="settings"
              onClick={() => navigate('/medico/disponibilidad')}
            >
              Gestionar disponibilidades y servicios
            </Button>
          </Card>

          <Card className="home-medico__sedes">
            <h3 className="sm-h3">Sedes de atención</h3>
            <ul className="home-medico__sedes-list">
              {SEDES_MOCK.map((sede, i) => (
                <li key={i} className="home-medico__sede-row">
                  <span className="home-medico__sede-icon">
                    {sede.virtual ? <Video size={18} /> : <MapPin size={18} />}
                  </span>
                  <div className="home-medico__sede-info">
                    <p className="home-medico__sede-nombre">{sede.nombre}</p>
                    <p className="sm-caption sm-muted">{sede.direccion}</p>
                  </div>
                  <span className="home-medico__sede-dias">{sede.dias}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        {/* Especialidades + Prácticas + Resumen */}
        <div className="home-medico__cards-row">
          <Card className="home-medico__cat">
            <h3 className="sm-h3"><Stethoscope size={18} /> Especialidades</h3>
            <ul className="home-medico__cat-list">
              {ESPECIALIDADES_MOCK.map((e, i) => <li key={i}>{e}</li>)}
            </ul>
          </Card>

          <Card className="home-medico__cat">
            <h3 className="sm-h3"><Activity size={18} /> Prácticas</h3>
            <ul className="home-medico__cat-list">
              {PRACTICAS_MOCK.map((p, i) => <li key={i}>{p}</li>)}
            </ul>
          </Card>

          <Card className="home-medico__cat">
            <h3 className="sm-h3"><BarChart3 size={18} /> Resumen semanal</h3>
            <ul className="home-medico__resumen-list">
              <li><span className="sm-muted">Turnos disponibles</span><strong>{resumen.disponibles}</strong></li>
              <li><span className="sm-muted">Turnos reservados</span><strong>{resumen.reservados}</strong></li>
              <li><span className="sm-muted">Próximo turno</span><strong>{resumen.proximoTurno}</strong></li>
            </ul>
          </Card>
        </div>

        <Card className="home-medico__semanal">
          <h2 className="sm-h2">Agenda semanal</h2>
          <div className="home-medico__tabla-wrap">
            <table className="home-medico__tabla">
              <thead>
                <tr>
                  <th>Día</th>
                  <th>Horario</th>
                  <th>Sede</th>
                  <th>Servicio</th>
                </tr>
              </thead>
              <tbody>
                {AGENDA_SEMANAL_MOCK.map((row, i) => (
                  <tr key={i}>
                    <td className="home-medico__td-dia">{row.dia}</td>
                    <td>{row.horario}</td>
                    <td>
                      <span className="home-medico__td-sede">
                        {row.sede === 'Teleconsulta' ? <Monitor size={18} /> : <MapPin size={18} />}
                        {row.sede}
                      </span>
                    </td>
                    <td>{row.servicio}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Próximos turnos del día */}
        <Card className="home-medico__agenda">
          <header className="home-medico__agenda-header">
            <h2 className="sm-h2">Próximos turnos del día</h2>
            <button
              className="home-medico__ver-todos"
              onClick={() => navigate('/medico/turnos')}
            >
              Ver agenda completa <MoveRight size={14} />
            </button>
          </header>

          {turnosHoy.length === 0 ? (
            <p className="sm-muted">No tenés turnos programados para hoy.</p>
          ) : (
            <ul className="home-medico__turnos-list">
              {turnosHoy.map((turno) => (
                <li key={turno.id} className="home-medico__turno-item">
                  <div className="home-medico__turno-left">
                    <div className="home-medico__turno-hora">
                      <span>{turno.hora}</span>
                    </div>
                    <div className="home-medico__turno-avatar">
                      <User size={18} />
                    </div>
                    <p className="home-medico__turno-datos">
                      <span className="home-medico__turno-nombre">{turno.paciente.nombre}</span>
                      <span className="home-medico__turno-practica">{turno.practica}</span>
                    </p>
                  </div>
                  <Pill variant={ESTADO_VARIANT[turno.estado] || 'neutral'}>
                    {turno.estado}
                  </Pill>
                </li>
              ))}
            </ul>
          )}
        </Card>

      </div>
    </main>
  );
}

function iniciales(nombre) {
  return nombre
    .replace(/^(Dra?\.?|Dr\.?)\s+/i, '')
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('');
}