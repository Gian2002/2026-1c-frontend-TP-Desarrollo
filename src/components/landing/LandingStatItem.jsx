import Icon from '../icon/Icon';

export default function LandingStatItem({ icon, title, text }) {
  return (
    <div className="landing-stat">
      <Icon name={icon} size={22} />
      <div>
        <strong>{title}</strong>
        <span>{text}</span>
      </div>
    </div>
  );
}