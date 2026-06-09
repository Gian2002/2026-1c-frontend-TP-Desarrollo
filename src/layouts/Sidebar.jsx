import { NavLink } from 'react-router-dom';
import Icon from '../components/icon/Icon';
import HelpCard from '../components/help-card/HelpCard';
import sweetMedicalLogo from '../assets/logos/sweet-medical-wordmark.png';

export default function Sidebar({
  brand = 'Sweet Medical',
  role = 'Healthcare Portal',
  nav = [],
  bottomSlot,
  open = false,
  onClose,
}) {
  return (
    <>
      {open && <div className="sm-side-scrim" onClick={onClose} />}

      <aside className={`sm-side${open ? ' is-open' : ''}`}>
        <button
          type="button"
          className="sm-side__close"
          onClick={onClose}
          aria-label="Cerrar menú"
        >
          <Icon name="x" size={20} />
        </button>

        <div className="sm-side-lock">
          <img
            src={sweetMedicalLogo}
            alt={brand}
            className="sm-side-logo"
          />
          <small className="sm-side-role">{role}</small>
        </div>

        <nav className="sm-nav" aria-label="Navegación principal">
          {nav.map((item) => (
            <NavLink
              key={item.id}
              to={item.to}
              end={item.end ?? item.to === '/'}
              className={({ isActive }) => (isActive ? 'active' : '')}
              onClick={onClose}
            >
              <Icon name={item.icon} size={19} />
              {item.label}
              {item.count ? (
                <span className="ct" aria-label={`${item.count} sin leer`}>
                  {item.count}
                </span>
              ) : null}
            </NavLink>
          ))}
        </nav>

        <div style={{ marginTop: 'auto' }}>
          {bottomSlot ?? <HelpCard />}
        </div>
      </aside>
    </>
  );
}