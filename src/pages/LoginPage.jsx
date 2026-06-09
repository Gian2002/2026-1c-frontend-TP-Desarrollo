import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginMock } from '../mocks/usuariosMock';
import { Link } from 'react-router-dom';
import Input from '../components/form/Input';
import Button from '../components/button/Button';
import Checkbox from '../components/form/Checkbox';
import '../styles/pages/LoginPage.css';
import sweetMedicalMark from '../assets/logos/sweet-medical-mark.svg';
import Icon from '../components/icon/Icon';

export default function LoginPage() {
  const [recordarme, setRecordarme] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

const handleLogin = () => {
    setError('');
    setLoading(true);

    loginMock(email, password)
      .then(({ usuario }) => {
        // Redirigís según el rol
        if (usuario.rol === 'paciente') navigate('/paciente/home');
        else if (usuario.rol === 'medico') navigate('/medico/home');
        else navigate('/');
      })
      .catch(err => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  };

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
            value={email}
            onChange={e => setEmail(e.target.value)}
          />

          <div style={{ position: 'relative' }}>
  <Input
    label="Contraseña"
    type={showPassword ? 'text' : 'password'}
    placeholder="Ingresá tu contraseña"
    iconLeft="lock"
    value={password}
    onChange={e => setPassword(e.target.value)}
  />
  <button
    type="button"
    onClick={() => setShowPassword(v => !v)}
    aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
    aria-pressed={showPassword}
    style={{
      position: 'absolute',
      right: '12px',
      bottom: '10px',
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      padding: 0,
      display: 'flex',
      color: '#9CA3AF'
    }}
  >
    <Icon name={showPassword ? 'eyeOff' : 'eye'} size={16} />
  </button>
</div>

            {error && (
            <p className="login-card__error">{error}</p>
            )}

          <div className="login-card__row">
            <Checkbox
              label="Recordarme"
              checked={recordarme}
              onChange={e => setRecordarme(e.target.checked)}
            />
            <button type="button" className="login-card__forgot">¿Olvidaste tu contraseña?</button>
          </div>

            <Button variant="primary"
            className="login-card__submit"
            onClick={handleLogin}
            disabled={loading}>
            {loading ? 'Ingresando...' : 'Iniciar sesión'}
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
        <span><span aria-hidden="true">🛡</span> Conexión segura</span>
        <span><span aria-hidden="true">📅</span> Gestión de turnos online</span>
        <span><span aria-hidden="true">👥</span> Más de 1.200 profesionales</span>
      </div>

    </main>
  );
}