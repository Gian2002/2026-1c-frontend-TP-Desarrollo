import { useEffect, useState } from 'react';

import { useSession } from '../contexts/SessionContext';
import { getPerfilPacienteDeUsuario } from '../api/usuarios';

// Resuelve el paciente.id REAL del usuario logueado (vía su perfil).
// El JWT trae el usuarioId; /turnos/disponibles y /pacientes/:id necesitan el paciente.id.
export default function usePacienteActual() {
  const { user } = useSession() || {};
  const usuarioId = user?.usuarioId || user?.id || user?.sub;

  const [estado, setEstado] = useState({
    cargando: true,
    error: null,
    pacienteId: null,
  });

  useEffect(() => {
    let activo = true;

    if (!usuarioId) {
      setEstado({ cargando: false, error: 'No hay una sesión de paciente activa.', pacienteId: null });
      return undefined;
    }

    setEstado({ cargando: true, error: null, pacienteId: null });

    getPerfilPacienteDeUsuario(usuarioId)
      .then((perfil) => {
        if (activo) {
          setEstado({ cargando: false, error: null, pacienteId: perfil.perfilId });
        }
      })
      .catch((error) => {
        console.error('No se pudo resolver el paciente del usuario:', error);
        if (activo) {
          setEstado({ cargando: false, error: 'No se pudo identificar al paciente.', pacienteId: null });
        }
      });

    return () => {
      activo = false;
    };
  }, [usuarioId]);

  return { usuarioId, ...estado };
}
