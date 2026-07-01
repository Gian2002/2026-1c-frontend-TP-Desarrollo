import { useEffect, useState } from 'react';
import { getPacientePorId } from '../api/pacientes';

// Adapta la respuesta de GET /pacientes/:id a la forma que espera DetallePaciente.
// Importante: conservamos usuarioId (data.usuario.id) porque el endpoint de turnos
// del paciente (/pacientes/:usuarioId/turnos) busca por el id del USUARIO, no por el _id del paciente.
function adaptarPacienteDetalle(data = {}) {
  const usuario = data.usuario || {};

  return {
    id: data.id ?? data._id ?? '',
    usuarioId: usuario.id ?? usuario._id ?? '',
    nombre: data.nombre ?? usuario.nombre ?? 'Paciente',
    dni: data.dni ?? usuario.dni ?? '',
    fechaNacimiento: data.fechaNacimiento ?? '',
    edad: data.edad ?? '',
    obraSocial: data.obraSocial?.nombre ?? data.obraSocial ?? '',
    plan: data.plan?.nombre ?? data.plan ?? '',
  };
}

export default function usePacienteDetalle(id) {
  const [paciente, setPaciente] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;

    let activo = true;

    setCargando(true);
    setError(null);

    getPacientePorId(id)
      .then((data) => {
        if (!activo) return;
        setPaciente(adaptarPacienteDetalle(data));
      })
      .catch((err) => {
        if (!activo) return;
        console.error('Error al cargar el paciente:', err);
        setError('No pudimos encontrar ese paciente.');
        setPaciente(null);
      })
      .finally(() => {
        if (activo) setCargando(false);
      });

    return () => {
      activo = false;
    };
  }, [id]);

  return {
    paciente,
    cargando,
    error,
  };
}