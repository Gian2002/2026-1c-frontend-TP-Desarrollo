import { useState, useEffect } from 'react';
import { obtenerNotificacionesMock } from '../mocks/notificacionesMock';

export default function useNotificaciones({ rol }) {
  const [notificaciones, setNotificaciones] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    let isMounted = true;
    setCargando(true);
    
    obtenerNotificacionesMock(rol).then((data) => {
      if (isMounted) {
        setNotificaciones(data);
        setCargando(false);
      }
    });

    return () => {
      isMounted = false;
    };
  }, [rol]);

  const marcarComoLeida = (id) => {
    setNotificaciones((prev) =>
      prev.map((notif) => (notif.id === id ? { ...notif, leida: true } : notif))
    );
  };

  return { notificaciones, cargando, marcarComoLeida };
}
