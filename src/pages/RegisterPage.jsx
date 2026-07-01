import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registro as registroApi, login as loginApi } from '../api/auth';
import { crearPaciente } from '../api/pacientes';
import { crearMedico } from '../api/medicos';
import { mensajeDeError } from '../api/client';
import { useSession } from '../contexts/SessionContext';
import Input from '../components/form/Input';
import Button from '../components/button/Button';
import Checkbox from '../components/form/Checkbox';
import Icon from '../components/icon/Icon';
import '../styles/pages/RegisterPage.css';


export default function RegisterPage() {
  const [rol, setRol] = useState('paciente');
  const [showPassword, setShowPassword] = useState(false);
  const [aceptaTerminos, setAceptaTerminos] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  // Si el usuario ya se creó y logueó pero falló crear el perfil, guardamos su id
  // para que el reintento reintente sólo el perfil (no se puede borrar: DELETE es admin-only).
  const [usuarioPendiente, setUsuarioPendiente] = useState(null);
  const navigate = useNavigate();
  const { login } = useSession();

  const [form, setForm] = useState({
    nombre: '',
    apellido: '',
    dni: '',
    fechaNacimiento: '',
    email: '',
    password: '',
    matricula: '',
  });

  const handleChange = (campo) => (e) => {
    setForm(prev => ({ ...prev, [campo]: e.target.value }));
  };

const validarForm = () => {
  if (!form.nombre || !form.apellido || !form.email || !form.password) {
    return 'Por favor completá todos los campos requeridos';
  }

  if (rol === 'paciente') {
    if (!form.dni || !form.fechaNacimiento) {
      return 'Por favor completá todos los campos requeridos';
    }

    const dniRegex = /^\d{7,8}$/;
    if (!dniRegex.test(form.dni)) {
      return 'El DNI debe tener entre 7 y 8 dígitos numéricos';
    }
  }

  if (rol === 'medico') {
    if (!form.matricula) {
      return 'La matrícula es requerida para médicos';
    }

    const matriculaRegex = /^\d{1,5}$/;
    if (!matriculaRegex.test(form.matricula)) {
      return 'La matrícula debe ser numérica de hasta 5 dígitos';
    }
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(form.email)) {
  return 'Ingresá un email válido';
  }

  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{8,}$/;
  if (!passwordRegex.test(form.password)) {
    return 'La contraseña debe tener al menos 8 caracteres, una mayúscula, una minúscula, un número y un símbolo';
  }

  if (!aceptaTerminos) {
    return 'Debés aceptar los Términos y Condiciones para continuar';
  }

  return null; // todo ok
};

const handleRegistro = async () => {
  const errorValidacion = validarForm();
  if (errorValidacion) {
    setError(errorValidacion);
    return;
  }

  setError('');
  setLoading(true);

  const nombreCompleto = `${form.nombre} ${form.apellido}`;

  try {
    let usuarioId = usuarioPendiente;

    // Paso 1: crear el usuario y loguearse. Se saltea si venimos de un reintento
    // donde el usuario ya quedó creado (y sólo falló el perfil).
    if (!usuarioId) {
      const resp = await registroApi({
        nombreUsuario: nombreCompleto,
        email: form.email,
        password: form.password,
        rol,
      });
      usuarioId = resp?.data?.id ?? resp?.id;

      // El paso 2 exige token (POST /pacientes|medicos no son públicos, y /medicos
      // requiere rol médico). Nos logueamos para obtenerlo; el interceptor de
      // apiClient lo toma de localStorage en la request siguiente.
      const { token } = await loginApi(form.email, form.password);
      login(token);
    }

    // Paso 2: crear el perfil (paciente/médico) asociado al usuario, ya autenticado.
    try {
      if (rol === 'paciente') {
        await crearPaciente({
          nombre: nombreCompleto,
          dni: form.dni,
          fechaNacimiento: form.fechaNacimiento,
          usuario: usuarioId,
        });
      } else {
        await crearMedico({
          matricula: form.matricula,
          nombre: nombreCompleto,
          usuario: usuarioId,
        });
      }
    } catch (errPerfil) {
      // No hay rollback posible (DELETE /usuarios es admin-only). Recordamos el
      // usuarioId para que el reintento reintente sólo el perfil, sin recrear el usuario.
      setUsuarioPendiente(usuarioId);
      throw errPerfil; // el catch externo muestra el mensaje de error
    }

    setUsuarioPendiente(null);
    navigate(rol === 'paciente' ? '/paciente/home' : '/medico/home');
  } catch (err) {
    setError(mensajeDeError(err, 'Error al crear la cuenta'));
  } finally {
    setLoading(false);
  }
  };

  return (
    <main className="register-page">
      <div className="register-brand">
        Sweet Medical
      </div>

      <div className="register-main">
        <div className="register-card">
          <h1 className="register-card__title">Crear cuenta</h1>
          <p className="register-card__subtitle">
            Completá tus datos para crear tu cuenta
            y acceder a todos los beneficios.
          </p>

          <div className="register-card__rol" role="group" aria-label="Tipo de cuenta">
            <button
              type="button"
              className={`register-rol__btn ${rol === 'paciente' ? 'active' : ''}`}
              aria-pressed={rol === 'paciente'}
              onClick={() => setRol('paciente')}
            >
              Paciente
            </button>
            <button
              type="button"
              className={`register-rol__btn ${rol === 'medico' ? 'active' : ''}`}
              aria-pressed={rol === 'medico'}
              onClick={() => setRol('medico')}
            >
              Médico
            </button>
          </div>

          <div className="register-card__row-inputs">
            <Input
              label="Nombre"
              type="text"
              placeholder="Ingresá tu nombre"
              iconLeft="user"
              value={form.nombre}
              onChange={handleChange('nombre')}
            />
            <Input
              label="Apellido"
              type="text"
              placeholder="Ingresá tu apellido"
              iconLeft="user"
              value={form.apellido}
              onChange={handleChange('apellido')}
            />
          </div>

          <Input
            label="Email"
            type="email"
            placeholder="Ingresá tu email"
            iconLeft="mail"
            value={form.email}
            onChange={handleChange('email')}
          />

          {rol === 'paciente' && (
            <>
              <Input
                label="DNI"
                type="text"
                placeholder="Ingresá tu DNI"
                iconLeft="fileText"
                value={form.dni}
                onChange={handleChange('dni')}
              />

              <Input
                label="Fecha de nacimiento"
                type="date"
                iconLeft="calendar"
                value={form.fechaNacimiento}
                onChange={handleChange('fechaNacimiento')}
              />
            </>
          )}

          {rol === 'medico' && (
            <Input
              label="Matrícula"
              type="text"
              placeholder="Ej: 12345"
              iconLeft="shield"
              value={form.matricula}
              onChange={handleChange('matricula')}
            />
          )}

          <div style={{ position: 'relative' }}>
            <Input
              label="Contraseña"
              type={showPassword ? 'text' : 'password'}
              placeholder="Crea una contraseña"
              iconLeft="lock"
              value={form.password}
              onChange={handleChange('password')}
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

          <p className="register-card__password-hint">
            Debe tener al menos 8 caracteres, incluir una mayúscula, un número y un símbolo.
          </p>

          <Checkbox
            label={
              <span>
                Acepto los{' '}
                <button type="button" className="register-card__link" onClick={(e) => e.stopPropagation()}>
                  Términos y Condiciones
                </button>
                {' '}y la{' '}
                <button type="button" className="register-card__link" onClick={(e) => e.stopPropagation()}>
                  Política de Privacidad
                </button>
              </span>
            }
            checked={aceptaTerminos}
            onChange={e => setAceptaTerminos(e.target.checked)}
            className="register-card__terms"
          />

          {error && <p className="register-card__error">{error}</p>}

          <Button
            variant="primary"
            className="register-card__submit"
            onClick={handleRegistro}
            disabled={loading}
            style={{ justifyContent: 'center' }}
          >
            {loading ? 'Creando cuenta...' : 'Crear cuenta'}
          </Button>

          <p className="register-card__login">
            ¿Ya tenés una cuenta?{' '}
            <Link to="/login" className="register-card__link">Iniciá sesión</Link>
          </p>
        </div>
      </div>

      <div className="sm-footer-badges">
        <span><span aria-hidden="true">🛡</span> Conexión segura</span>
        <span><span aria-hidden="true">📅</span> Gestión de turnos online</span>
        <span><span aria-hidden="true">👥</span> Más de 1.200 profesionales</span>
      </div>
    </main>
  );
}