import { Link } from 'react-router-dom';

import Card from '../card/Card';
import IconCircle from '../icon-circle/IconCircle';
import Icon from '../icon/Icon';

import './QuickActionCard.css';

export default function QuickActionCard({ icon, titulo, texto, accion, to, badge }) {
  return (
    <Card className="home-qa">
      {badge ? <span className="home-qa__badge">{badge}</span> : null}
      <IconCircle icon={icon} />
      <b>{titulo}</b>
      <p>{texto}</p>
      <Link to={to} className="home-qa__link">
        {accion} <Icon name="arrowRight" size={14} />
      </Link>
    </Card>
  );
}
