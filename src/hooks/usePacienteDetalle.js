import { useEffect, useState } from 'react';
import { obtenerPacienteMock } from '../mocks/pacienteMock';

export default function usePacienteDetalle(id) {
  const [paciente, setPaciente] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;

    setCargando(true);
    setError(null);

    obtenerPacienteMock(id)
      .then((pacienteObtenido) => {
        setPaciente(pacienteObtenido);
      })
      .catch((error) => {
        setError(error.message);
        setPaciente(null);
      })
      .finally(() => {
        setCargando(false);
      });
  }, [id]);

  return {
    paciente,
    cargando,
    error,
  };
}