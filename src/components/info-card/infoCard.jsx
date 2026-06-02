import Card from '../card/Card';
import IconCircle from '../icon-circle/IconCircle';
import './infoCard.css';

export default function InfoCard({
  icon,
  title,
  text,
  children,
  className = '',
}) {
  return (
    <Card className={`sm-info-card ${className}`.trim()}>
      {icon && <IconCircle icon={icon} size={58} />}

      <div className="sm-info-card__content">
        <h3>{title}</h3>

        {text && <p>{text}</p>}

        {children}
      </div>
    </Card>
  );
}