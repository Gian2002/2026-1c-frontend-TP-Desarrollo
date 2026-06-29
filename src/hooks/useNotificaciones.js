import { useState, useEffect } from 'react';
import { useSession } from '../contexts/SessionContext';
import { getNotificacionesUsuario, marcarNotificacionLeida } from '../api/notificaciones';

export default function useNotificaciones({ rol }) {
  const { user } = useSession() || {};
  const [notificaciones, setNotificaciones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [tipoFiltro, setTipoFiltro] = useState('nuevas'); // 'nuevas', 'leidas' o 'todas'

  useEffect(() => {
    let isMounted = true;
    
    if (!user?.id) {
      if (isMounted) setCargando(false);
      return;
    }

    setCargando(true);
    
    getNotificacionesUsuario(user.id, tipoFiltro, page, 10)
      .then((response) => {
        if (isMounted) {
          const adaptadas = response.data.map((n) => {
            let remitenteNombre = 'Sistema';
            if (n.remitente) {
              if (n.remitente.nombre && n.remitente.apellido) {
                remitenteNombre = `${n.remitente.nombre} ${n.remitente.apellido}`;
              } else if (n.remitente.nombreUsuario) {
                remitenteNombre = n.remitente.nombreUsuario;
              }
            }
            let fechaFormateada = n.fechaHoraCreacion;
            if (fechaFormateada) {
              const d = new Date(fechaFormateada);
              fechaFormateada = d.toLocaleString('es-AR', {
                year: 'numeric', month: '2-digit', day: '2-digit',
                hour: '2-digit', minute: '2-digit'
              }).replace(',', '');
            }

            return {
              id: n.id,
              mensaje: n.mensaje,
              fecha: fechaFormateada,
              leida: n.leida,
              remitente: remitenteNombre,
              turnoId: n.turnoId,
            };
          });
          setNotificaciones(adaptadas);
          setTotalPages(response.pagination.totalPages || 1);
          setCargando(false);
        }
      })
      .catch((err) => {
        console.error('Error al obtener notificaciones:', err);
        if (isMounted) setCargando(false);
      });

    return () => {
      isMounted = false;
    };
  }, [user?.id, tipoFiltro, page]);

  const marcarComoLeida = async (id) => {
    if (!user?.id) return;
    try {
      await marcarNotificacionLeida(user.id, id);
      setNotificaciones((prev) =>
        prev.map((notif) => (notif.id === id ? { ...notif, leida: true } : notif))
      );
    } catch (err) {
      console.error('Error al marcar notificación como leída:', err);
    }
  };

  return { 
    notificaciones, 
    cargando, 
    marcarComoLeida,
    page,
    setPage,
    totalPages,
    tipoFiltro,
    setTipoFiltro
  };
}
