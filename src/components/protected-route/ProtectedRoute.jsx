import { Navigate } from 'react-router-dom';
import { useSession } from '../../contexts/SessionContext';

export function ProtectedRoute({ children, rolRequerido }) {
  const { user } = useSession();
  if (!user) return <Navigate to="/login" replace />;
  if (rolRequerido && user.rol !== rolRequerido && user.rol !== 'admin') {
    return <Navigate to="/login" replace />;
  }
  return children;
}