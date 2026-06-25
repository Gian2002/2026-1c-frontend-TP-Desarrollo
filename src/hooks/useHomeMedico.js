import { useEffect, useState } from 'react';
import { useSession } from '../contexts/SessionContext';
import { getMedicoPorId } from '../api/medicos';
import { getPerfilMedicoDeUsuario } from '../api/usuarios';

const DIAS = {
  LUNES: 'Lunes',
  MARTES: 'Martes',
  MIERCOLES: 'Miércoles',
  JUEVES: 'Jueves',
  VIERNES: 'Viernes',
  SABADO: 'Sábado',
  DOMINGO: 'Domingo',
};

function adaptarMedico(data) {
  const especialidades = data.especialidades?.map((e) => e.nombre) || [];
  const practicas = data.practicas?.map((p) => p.nombre) || [];

  const sedes = (data.sedes || []).map((sede) => {
    const disponibilidades = data.disponibilidades?.filter(
      (d) => d.sede?.id === sede.id
    ) || [];

    return {
      nombre: sede.nombre,
      direccion: sede.direccion,
      dias: disponibilidades
        .map((d) => DIAS[d.diaSemana] || d.diaSemana)
        .join(', '),
      virtual: false,
    };
  });

  const agendaSemanal = (data.disponibilidades || []).map((d) => ({
    dia: DIAS[d.diaSemana] || d.diaSemana,
    horario: `${d.horaDesde} a ${d.horaHasta}`,
    sede: d.sede?.nombre || '',
    servicio: d.especialidad?.nombre || d.practica?.nombre || '',
  }));

  return {
    medico: {
      nombre: data.nombre,
      matricula: data.matricula,
      especialidades,
      modalidad: 'Atención presencial',
      email: data.usuario?.nombreUsuario || '',
    },
    sedes,
    especialidades,
    practicas,
    agendaSemanal,
    resumen: {
      disponibles: data.disponibilidades?.length || 0,
      reservados: 0,
      proximoTurno: 'Sin turnos',
    },
    turnosHoy: [],
  };
}

export default function useHomeMedico() {
  const { user } = useSession();
  const usuarioId = user?.usuarioId || user?.id || user?.sub;

  const [estado, setEstado] = useState({
    cargando: true,
    error: null,
    medico: null,
    sedes: [],
    especialidades: [],
    practicas: [],
    agendaSemanal: [],
    turnosHoy: [],
    resumen: {
      disponibles: 0,
      reservados: 0,
      proximoTurno: 'Sin turnos',
    },
  });

  useEffect(() => {
    if (!usuarioId) {
      setEstado((prev) => ({
        ...prev,
        cargando: false,
        error: 'No se pudo cargar el perfil medico.',
      }));
      return;
    }

    getPerfilMedicoDeUsuario(usuarioId)
      .then((perfilUsuario) => getMedicoPorId(perfilUsuario.perfilId))
      .then((data) => {
        setEstado({
          cargando: false,
          error: null,
          ...adaptarMedico(data),
        });
      })
      .catch((error) => {
        console.error('Error al cargar el perfil medico:', error);
        setEstado((prev) => ({
          ...prev,
          cargando: false,
          error: 'No se pudo cargar el perfil medico.',
        }));
      });
  }, [usuarioId]);

  return estado;
}

