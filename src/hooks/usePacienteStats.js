import { useEffect, useState } from 'react';
import { obtenerPacienteStatsMock } from '../mocks/pacienteStatsMock.js';

export default function usePacienteStats() {
  const [stats, setStats] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    setCargando(true);

    obtenerPacienteStatsMock()
      .then((statsData) => {
        setStats(statsData);
      })
      .finally(() => {
        setCargando(false);
      });
  }, []);

  return {
    stats,
    cargando,
  };
}
