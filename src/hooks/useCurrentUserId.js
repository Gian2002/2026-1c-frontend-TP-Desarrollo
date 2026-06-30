import { useSession } from '../contexts/SessionContext';

// El usuarioId del usuario logueado, resuelto desde el JWT.
// (El back puede traerlo como usuarioId, id o sub según el endpoint/token.)
export default function useCurrentUserId() {
  const { user } = useSession() || {};
  return user?.usuarioId || user?.id || user?.sub;
}
