import { useEffect, useState } from 'react';
import { obtenerPacienteMock } from '../mocks/pacienteMock.js';

export default function usePacienteDetalle() {
  const [paciente, setPaciente] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    setCargando(true);

    obtenerPacienteMock()
      .then((pacienteData) => {
        setPaciente(pacienteData);
      })
      .finally(() => {
        setCargando(false);
      });
  }, []);

  return {
    paciente,
    cargando,
  };
}