import { useEffect, useState } from 'react';
import { useSession } from '../contexts/SessionContext';
import { getMedicoPorId } from '../api/medicos';
import { getPerfilMedicoDeUsuario } from '../api/usuarios';
import { obtenerTurnosMedico } from '../api/turnos';
import { adaptarListaTurnos } from '../utils/adaptarTurno';
import { esTurnoDeHoy } from '../utils/fechasTurnos';

const DIAS = {
  LUNES: 'Lunes',
  MARTES: 'Martes',
  MIERCOLES: 'Miercoles',
  JUEVES: 'Jueves',
  VIERNES: 'Viernes',
  SABADO: 'Sabado',
  DOMINGO: 'Domingo',
};

const ORDEN_DIAS = ['LUNES', 'MARTES', 'MIERCOLES', 'JUEVES', 'VIERNES', 'SABADO', 'DOMINGO'];
const ORDEN_DIAS_LABEL = ['Lunes', 'Martes', 'Miercoles', 'Jueves', 'Viernes', 'Sabado', 'Domingo'];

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

function fechaTurno(turno) {
  if (turno.fechaHora) {
    const fecha = new Date(turno.fechaHora);
    if (!Number.isNaN(fecha.getTime())) return fecha;
  }

  if (!turno.fecha || !turno.hora) return null;

  const [dia, mes, anio] = turno.fecha.split('/').map(Number);
  const [hora, minutos] = turno.hora.split(':').map(Number);
  if (!dia || !mes || !anio || Number.isNaN(hora) || Number.isNaN(minutos)) return null;

  return new Date(anio, mes - 1, dia, hora, minutos);
}

function contarTurnosReservadosSemana(turnos, referencia = new Date()) {
  const desde = inicioSemana(referencia);
  const hasta = finSemana(referencia);

  return turnos
    .filter((turno) => turno.estado !== 'Cancelado')
    .filter((turno) => {
      const fecha = fechaTurno(turno);
      return fecha && fecha >= desde && fecha < hasta;
    }).length;
}

function esMismoDia(fechaA, fechaB) {
  return (
    fechaA.getFullYear() === fechaB.getFullYear() &&
    fechaA.getMonth() === fechaB.getMonth() &&
    fechaA.getDate() === fechaB.getDate()
  );
}

function proximoTurnoTexto(turnos) {
  const ahora = new Date();
  const proximo = [...turnos]
    .filter((item) => item.estado !== 'Cancelado')
    .map((item) => ({ turno: item, fecha: fechaTurno(item) }))
    .filter(({ fecha }) => fecha && fecha >= ahora)
    .sort((a, b) => a.fecha - b.fecha)[0];

  if (!proximo) return 'Sin turnos';

  const { fecha, turno } = proximo;

  if (esMismoDia(fecha, ahora)) return `HOY ${turno.hora}`;

  const manana = new Date(ahora);
  manana.setDate(manana.getDate() + 1);
  if (esMismoDia(fecha, manana)) return `Manana ${turno.hora}`;

  const dia = DIAS_CORTOS[fecha.getDay()];
  const fechaTexto = `${String(fecha.getDate()).padStart(2, '0')}/${String(fecha.getMonth() + 1).padStart(2, '0')}`;

  return `${dia} ${fechaTexto} ${turno.hora}`;
}

function adaptarMedico(data, turnos = []) {
  const especialidades = data.especialidades?.map((e) => e.nombre) || [];
  const practicas = data.practicas?.map((p) => p.nombre) || [];

  // Solo mostrar sedes que tengan al menos una disponibilidad asociada
  const sedes = (data.sedes || [])
    .map((sede) => {
      const disponibilidades = (data.disponibilidades || []).filter(
        (d) => d.sede?.id === sede.id
      );

      // Deduplicar y ordenar días Lunes → Domingo
      const diasUnicos = [...new Set(
        disponibilidades.map((d) => DIAS[d.diaSemana] || d.diaSemana)
      )].sort((a, b) => ORDEN_DIAS_LABEL.indexOf(a) - ORDEN_DIAS_LABEL.indexOf(b));

      return {
        nombre: sede.nombre,
        direccion: sede.direccion,
        dias: diasUnicos.join(', '),
        virtual: false,
        _count: disponibilidades.length,
      };
    })
    .filter((sede) => sede._count > 0)
    .map(({ _count, ...sede }) => sede);

  // Ordenar disponibilidades Lunes → Domingo, y dentro del mismo día por hora
  const disponibilidadesOrdenadas = [...(data.disponibilidades || [])].sort((a, b) => {
    const diaA = ORDEN_DIAS.indexOf(a.diaSemana);
    const diaB = ORDEN_DIAS.indexOf(b.diaSemana);
    if (diaA !== diaB) return diaA - diaB;
    return a.horaDesde.localeCompare(b.horaDesde);
  });

  const agendaSemanal = disponibilidadesOrdenadas.map((d) => ({
    dia: DIAS[d.diaSemana] || d.diaSemana,
    diaSemana: d.diaSemana,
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
      email: data.usuario?.email || '',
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