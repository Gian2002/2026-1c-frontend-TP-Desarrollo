import { useState } from 'react';
import { Link } from 'react-router-dom';
import Input from '../components/form/Input';
import Button from '../components/button/Button';
import Checkbox from '../components/form/Checkbox';
import '../styles/pages/LoginPage.css';
import sweetMedicalMark from '../assets/logos/sweet-medical-mark.svg';

export default function LoginPage() {
  const [recordarme, setRecordarme] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="login-page">
    <div className="login-brand">
    Sweet Medical
    </div>

    <div className="login-main">
        <div className="login-card">
          <h1 className="login-card__title">Iniciá sesión</h1>
          <p className="login-card__subtitle">
            Ingresá a tu cuenta para acceder a tu cobertura,
            gestionar turnos y consultar tus beneficios.
          </p>

          <Input
            label="Email"
            type="email"
            placeholder="Ingresá tu email"
            iconLeft="mail"
          />

          <Input
            label="Contraseña"
            type={showPassword ? 'text' : 'password'}
            placeholder="Ingresá tu contraseña"
            iconLeft="lock"
          />

          <div className="login-card__row">
            <Checkbox
              label="Recordarme"
              checked={recordarme}
              onChange={e => setRecordarme(e.target.checked)}
            />
            <a href="#" className="login-card__forgot">¿Olvidaste tu contraseña?</a>
          </div>

          <Button variant="primary" className="login-card__submit">
            Iniciar sesión
          </Button>

          <div className="login-card__divider">
            <span>o continuá con</span>
          </div>

          <Link to="/registro" className="login-card__register-link">
            <Button variant="secondary" iconLeft="userPlus">
              Crear cuenta
            </Button>
          </Link>
        </div>
      </div>

      <div className="login-footer-badges">
        <span>🛡 Conexión segura</span>
        <span>📅 Gestión de turnos online</span>
        <span>👥 Más de 1.200 profesionales</span>
      </div>

    </main>
  );
}