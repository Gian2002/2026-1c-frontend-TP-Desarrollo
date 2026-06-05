import { useEffect, useState } from 'react';
import { obtenerHistorialTurnosMock } from '../mocks/historialTurnosMock';

export default function useHistorialTurnos({ busqueda, estado }) {
  const [turnos, setTurnos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    setCargando(true);

    obtenerHistorialTurnosMock({ busqueda, estado })
      .then((data) => {
        setTurnos(data);
      })
      .finally(() => {
        setCargando(false);
      });
  }, [busqueda, estado]);

  return {
    turnos,
    cargando,
  };
}