import { Link } from 'react-router-dom';
import Button from '../button/Button';

export default function LandingActionLink({
  to = '/app',
  variant = 'primary',
  iconLeft,
  children,
  className = '',
}) {
  return (
    <Link to={to} className={`landing-action-link ${className}`.trim()}>
      <Button variant={variant} iconLeft={iconLeft}>
        {children}
      </Button>
    </Link>
  );
}