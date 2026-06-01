import { NavLink } from 'react-router-dom';
import Icon from '../components/icon/Icon';
import HelpCard from '../components/help-card/HelpCard';

export default function Sidebar({
  brand = 'Sweet Medical',
  role = 'Healthcare Portal',
  nav = [],
  bottomSlot,
}) {
  return (
    <aside className="sm-side">
      <div className="sm-side-lock">
        <div className="sq">SM</div>
        <div>
          <b>{brand}</b>
          <small>{role}</small>
        </div>
      </div>
      <nav className="sm-nav">
        {nav.map((item) => (
          <NavLink
            key={item.id}
            to={item.to}
            end={item.end ?? item.to === '/'}
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            <Icon name={item.icon} size={19} />
            {item.label}
            {item.count ? <span className="ct">{item.count}</span> : null}
          </NavLink>
        ))}
      </nav>
      <div style={{ marginTop: 'auto' }}>
        {bottomSlot ?? <HelpCard />}
      </div>
    </aside>
  );
}
