import { Link } from 'react-router-dom';

import Card from '../components/card/Card';
import Button from '../components/button/Button';
import Icon from '../components/icon/Icon';

import LandingActionLink from '../components/landing/LandingActionLink';
import LandingFeatureSection from '../components/landing/LandingFeatureSection';
import LandingStatItem from '../components/landing/LandingStatItem';

import sweetMedicalWordmark from '../assets/logos/sweet-medical-wordmark.png';

import '../styles/pages/LandingPage.css';

const coverageItems = [
  {
    icon: 'shieldCheck',
    title: 'Cobertura simple',
    text: 'Consultá tu plan, beneficios y estado de cobertura desde un solo lugar.',
  },
  {
    icon: 'fileText',
    title: 'Información clara',
    text: 'Accedé a tus datos de afiliación, prácticas y centros disponibles.',
  },
  {
    icon: 'calendarCheck',
    title: 'Turnos incluidos',
    text: 'Reservá turnos con profesionales asociados según tu cobertura disponible.',
  },
];

const medicalCenters = [
  {
    icon: 'building',
    title: 'Centros asociados',
    text: 'Encontrá clínicas, consultorios y centros médicos cercanos a tu zona.',
  },
  {
    icon: 'mapPin',
    title: 'Ubicación fácil',
    text: 'Visualizá direcciones y sedes disponibles para cada especialidad.',
  },
  {
    icon: 'heart',
    title: 'Atención de confianza',
    text: 'Accedé a una red de profesionales pensada para acompañarte mejor.',
  },
];

const stats = [
  { icon: 'checkCircle', title: '+500.000', text: 'Afiliados confían en nosotros' },
  { icon: 'star', title: '+15.000', text: 'Profesionales en nuestra red' },
  { icon: 'heart', title: '+1.200', text: 'Centros médicos asociados' },
  { icon: 'shield', title: 'Seguridad', text: 'Tus datos siempre protegidos' },
];

export default function LandingPage() {
  return (
    <main className="landing">
      <header className="landing-nav">
        <a href="#top" className="landing-logo" aria-label="Sweet Medical">
          <img
            src={sweetMedicalWordmark}
            alt="Sweet Medical"
            className="landing-logo-img"
          />
        </a>

        <nav className="landing-menu" aria-label="Navegación principal">
          <a href="#sumate">Registrate</a>
          <a href="#coberturas">Coberturas</a>
          <a href="#centros-medicos">Centros médicos</a>
        </nav>

        <Link to="/login" className="landing-login-link">
          <Button variant="primary" iconLeft="user">
            LOGIN
          </Button>
        </Link>
      </header>

      <section id="top" className="landing-hero">
        <div className="landing-hero-inner">
          <Card className="landing-hero-card">
            <h1>
              Tu salud, más simple,
              <span> más cerca.</span>
            </h1>

            <p className="landing-hero-text">
              Sweet Medical es una plataforma diseñada para ayudarte a gestionar
              tu cobertura, encontrar profesionales y acceder a la atención que
              necesitás, todo en un solo lugar.
            </p>

            <div className="landing-quote">
              <Icon name="heart" size={30} />
              <p>
                Porque cuando tu salud está en <b>Sweet hands</b>,
                todo fluye mejor.
              </p>
            </div>
          </Card>
        </div>
      </section>

      <section className="landing-stats" aria-label="Indicadores de Sweet Medical">
        {stats.map((stat) => (
          <LandingStatItem
            key={stat.title}
            icon={stat.icon}
            title={stat.title}
            text={stat.text}
          />
        ))}
      </section>

      <div className="landing-divider" />

      <section id="sumate" className="landing-join">
        <Card className="landing-join-card">
          <div className="landing-join-copy">
            <span className="sm-overline">Registrate</span>
            <h2>Empezá a gestionar tu salud de forma más simple</h2>
            <p>
              Registrate en Sweet Medical y accedé a tu cobertura, tus turnos
              y los centros médicos disponibles desde un solo lugar.
            </p>
          </div>

          <div className="landing-join-actions">
            <LandingActionLink to="/registro" variant="primary" iconLeft="plusCircle">
              Registrarse
            </LandingActionLink>

            <LandingActionLink to="/login" variant="secondary" iconLeft="user">
              Ya tengo cuenta
            </LandingActionLink>
          </div>
        </Card>
      </section>

      <div className="landing-divider" />

      <LandingFeatureSection
        id="coberturas"
        overline="Coberturas"
        title="Gestioná tu cobertura sin vueltas"
        description="Centralizá la información de tu plan, beneficios y turnos disponibles para resolver todo de manera más simple."
        socialLine={
          <>
            Trabajamos con obras sociales como <b>OSDI</b>, <b>Medicuz</b>,
            <b> Avilan</b>, <b>Saludi</b> y <b>VidaNet</b>.
          </>
        }
        items={coverageItems}
      />

      <div className="landing-divider" />

      <LandingFeatureSection
        id="centros-medicos"
        overline="Centros médicos"
        title="Encontrá atención cerca tuyo"
        description="Accedé a centros médicos asociados, profesionales disponibles y sedes de atención según tus necesidades."
        items={medicalCenters}
        className="landing-section-alt"
      />

      <footer className="landing-footer">
        <div className="landing-footer-inner">
          <div className="landing-footer-brand">
            <strong>Sweet Medical</strong>
            <p>
              Plataforma para gestionar cobertura, turnos y profesionales en un
              solo lugar.
            </p>
          </div>

          <div className="landing-footer-col">
            <h4>Portal</h4>
            <a href="#sumate">Sumate</a>
            <a href="#coberturas">Coberturas</a>
            <a href="#centros-medicos">Centros médicos</a>
          </div>

          <div className="landing-footer-col">
            <h4>Soporte</h4>
            <a href="mailto:soporte@sweetmedical.com">
              soporte@sweetmedical.com
            </a>
            <a href="tel:+541100000000">+54 11 0000-0000</a>
            <span>Lunes a viernes de 9 a 18 hs</span>
          </div>

          <div className="landing-footer-col">
            <h4>Legal</h4>
            <button type="button">Términos y condiciones</button>
            <button type="button">Política de privacidad</button>
            <button type="button">Seguridad de datos</button>
          </div>
        </div>

        <div className="landing-footer-bottom">
          <span>© 2026 Sweet Medical. Todos los derechos reservados.</span>
          <span>Hecho para cuidar tu salud.</span>
        </div>
      </footer>
    </main>
  );
}