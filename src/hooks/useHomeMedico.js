import { useEffect, useState } from 'react';
import useCurrentUserId from './useCurrentUserId';
import { getMedicoPorId } from '../api/medicos';
import { getPerfilMedicoDeUsuario } from '../api/usuarios';
import { obtenerTurnosMedico } from '../api/turnos';
import { adaptarListaTurnos } from '../utils/adaptarTurno';
import { esTurnoDeHoy, esTurnoDeManana, fechaHoraDeTurno } from '../utils/fechasTurnos';
import { partesEnAR } from '../utils/formato';

const DIAS = {
  LUNES: 'Lunes',
  MARTES: 'Martes',
  MIERCOLES: 'Miercoles',
  JUEVES: 'Jueves',
  VIERNES: 'Viernes',
  SABADO: 'Sabado',
  DOMINGO: 'Domingo',
};



//TAL VEZ PASARLO A BACK??? I ON KNOW
const DIAS_CORTOS = ['Dom', 'Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab'];

function fechaInicioDia(fecha) {
  return new Date(fecha.getFullYear(), fecha.getMonth(), fecha.getDate());
}

function inicioSemana(fecha = new Date()) {
  const inicio = fechaInicioDia(fecha);
  const dia = inicio.getDay();
  const distanciaAlLunes = dia === 0 ? -6 : 1 - dia;
  inicio.setDate(inicio.getDate() + distanciaAlLunes);
  return inicio;
}

function finSemana(fecha = new Date()) {
  const fin = inicioSemana(fecha);
  fin.setDate(fin.getDate() + 7);
  return fin;
}

function contarTurnosReservadosSemana(turnos, referencia = new Date()) {
  const desde = inicioSemana(referencia);
  const hasta = finSemana(referencia);

  return turnos
    .filter((turno) => turno.estado !== 'Cancelado')
    .filter((turno) => {
      const fecha = fechaHoraDeTurno(turno);
      return fecha && fecha >= desde && fecha < hasta;
    }).length;
}

function proximoTurnoTexto(turnos) {
  const ahora = new Date();
  const proximo = [...turnos]
    .filter((item) => item.estado !== 'Cancelado')
    .map((item) => ({ turno: item, fecha: fechaHoraDeTurno(item) }))
    .filter(({ fecha }) => fecha && fecha >= ahora)
    .sort((a, b) => a.fecha - b.fecha)[0];

  if (!proximo) return 'Sin turnos';

  const { turno } = proximo;

  if (esTurnoDeHoy(turno)) return `HOY ${turno.hora}`;
  if (esTurnoDeManana(turno)) return `Manana ${turno.hora}`;

  // "Vie 08/06 10:00" en hora AR.
  const p = partesEnAR(turno.fechaHora);
  const indiceDia = new Date(Date.UTC(p.anio, p.mes - 1, p.dia)).getUTCDay();
  return `${DIAS_CORTOS[indiceDia]} ${p.dia}/${p.mes} ${turno.hora}`;
}

function adaptarMedico(data, turnos = []) {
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
      modalidad: 'Atencion presencial',
      email: data.usuario?.nombreUsuario || '',
    },
    sedes,
    especialidades,
    practicas,
    agendaSemanal,
    resumen: {
      reservados: contarTurnosReservadosSemana(turnos),
      proximoTurno: proximoTurnoTexto(turnos),
    },
    turnosHoy: turnos.filter(esTurnoDeHoy).slice(0, 4),
  };
}

export default function useHomeMedico() {
  const usuarioId = useCurrentUserId();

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

    Promise.all([
      getPerfilMedicoDeUsuario(usuarioId).then((perfilUsuario) =>
        getMedicoPorId(perfilUsuario.perfilId)
      ),
      obtenerTurnosMedico(usuarioId, { estado: 'futuros' }).then(adaptarListaTurnos),
    ])
      .then(([data, turnos]) => {
        setEstado({
          cargando: false,
          error: null,
          ...adaptarMedico(data, turnos),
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
