import Card from '../card/Card';
import './StatsCard.css';

export default function StatsCard({ items = [], className = '' }) {
  return (
    <Card className={`stats-card ${className}`.trim()}>
      {items.map((item) => (
        <StatsRow
          key={item.id || item.label}
          icon={item.icon}
          label={item.label}
          value={item.value}
          variant={item.variant}
        />
      ))}
    </Card>
  );
}

function StatsRow({ icon, label, value, variant }) {
  return (
    <div className="stats-card__row">
      <div className="stats-card__icon">
        <img src={icon} alt="" />
      </div>

      <span className="stats-card__label">{label}</span>

      <strong className={`stats-card__value ${variant ? `is-${variant}` : ''}`}>
        {value}
      </strong>
    </div>
  );
}