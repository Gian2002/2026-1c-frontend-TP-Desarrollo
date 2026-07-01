import { useEffect, useMemo, useState } from 'react';

import { useSession } from '../contexts/SessionContext';
import useCatalogos from './useCatalogos';
import { getMedicos } from '../api/catalogos';
import { mensajeDeError } from '../api/client';
import {
  agregarDisponibilidades,
  eliminarDisponibilidad as eliminarDisponibilidadApi,
  agregarEspecialidadMedico,
  eliminarEspecialidadMedico,
  agregarPracticaMedico,
  eliminarPracticaMedico,
} from '../api/disponibilidad';

const CATEGORIA_TAB_MAP = {
  'Especialidades': 'Especialidad',
  'Prácticas':      'Práctica',
};

const ORDEN_DIAS = ['LUNES', 'MARTES', 'MIERCOLES', 'JUEVES', 'VIERNES', 'SABADO', 'DOMINGO'];

export default function useDisponibilidad() {
  const { user } = useSession();
  const usuarioId = user?.usuarioId || user?.id || user?.sub;
  const catalogos = useCatalogos();

  const [medico, setMedico] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const [tabServicios, setTabServicios] = useState('Todos');

  useEffect(() => {
    if (!usuarioId) {
      setMedico(null);
      setCargando(false);
      setError('No se pudo identificar al médico logueado.');
      return;
    }

    setCargando(true);
    setError(null);

    getMedicos()
      .then((medicos) => {
        const propio = medicos.find((m) => m.usuario?.id === usuarioId);
        if (!propio) throw new Error('No se encontró el médico asociado a este usuario.');
        setMedico(propio);
      })
      .catch((error) => {
        console.error('Error al cargar el médico:', error);
        setMedico(null);
        setError(mensajeDeError(error, 'No se pudo cargar la disponibilidad.'));
      })
      .finally(() => setCargando(false));
  }, [usuarioId]);


  const armarBloque = (datos) => ({
  diaSemana: datos.diaSemana,
  horaDesde: datos.horaDesde,
  horaHasta: datos.horaHasta,
  sede: datos.sedeId,           // ← sedeId → sede
  ...(datos.especialidadId ? { especialidad: datos.especialidadId } : {}),  // ← especialidadId → especialidad
  ...(datos.practicaId ? { practica: datos.practicaId } : {}),              // ← practicaId → practica
});

  const agregarDisponibilidad = (datos) => {
    if (!medico) return;

    agregarDisponibilidades(medico.id, [armarBloque(datos)])
      .then((respuesta) => setMedico(respuesta.data))
      .catch((error) => {
        console.error('Error al agregar disponibilidad:', error);
        setError(mensajeDeError(error, 'No se pudo agregar la disponibilidad.'));
      });
  };

  const eliminarDisponibilidad = (bloque) => {
    if (!medico) return;
    eliminarDisponibilidadApi(medico.id, bloque.id) 
      .then((respuesta) => setMedico(respuesta.data))
      .catch((error) => {
        console.error('Error al eliminar disponibilidad:', error);
        setError(mensajeDeError(error, 'No se pudo eliminar la disponibilidad.'));
      });
  };

  
  const editarDisponibilidad = (bloqueViejo, datosNuevos) => {
    if (!medico) return;
    eliminarDisponibilidadApi(medico.id, bloqueViejo.id)
      .then(() => agregarDisponibilidades(medico.id, [armarBloque(datosNuevos)]))
      .then((respuesta) => setMedico(respuesta.data))
      .catch((error) => {
        console.error('Error al editar disponibilidad:', error);
        setError(mensajeDeError(error, 'No se pudo editar la disponibilidad.'));
      });
  };

  const agregarServicio = ({ nombre, codigo, tipo }) => {
    if (!medico) return;

    const accion = tipo === 'Especialidad'
      ? agregarEspecialidadMedico(medico.id, nombre)
      : agregarPracticaMedico(medico.id, codigo);

    accion
      .then((respuesta) => setMedico(respuesta.data))
      .catch((error) => {
        console.error('Error al agregar servicio:', error);
        setError(mensajeDeError(error, 'No se pudo agregar el servicio.'));
      });
  };

  const eliminarServicio = ({ id, tipo }) => {
    if (!medico) return;

    const accion = tipo === 'Especialidad'
      ? eliminarEspecialidadMedico(medico.id, id)
      : eliminarPracticaMedico(medico.id, id);

    accion
      .then((respuesta) => setMedico(respuesta.data))
      .catch((error) => {
        console.error('Error al eliminar servicio:', error);
        setError(mensajeDeError(error, 'No se pudo eliminar el servicio.'));
      });
  };

  const disponibilidadOrdenada = useMemo(() => {
    const lista = medico?.disponibilidades || [];
    return [...lista].sort((a, b) => {
      const diaA = ORDEN_DIAS.indexOf(a.diaSemana);
      const diaB = ORDEN_DIAS.indexOf(b.diaSemana);
      if (diaA !== diaB) return diaA - diaB;
      return a.horaDesde.localeCompare(b.horaDesde);
    });
  }, [medico]);

  const servicios = useMemo(() => {
    if (!medico) return [];

    const catalogoEsp = new Map(catalogos.especialidades.map((e) => [e.id, e]));
    const catalogoPra = new Map(catalogos.practicas.map((p) => [p.id, p]));

    const esp = (medico.especialidades || []).map((e) => ({
      id: e.id,
      tipo: 'Especialidad',
      categoria: 'Especialidad',
      nombre: e.nombre,
      duracion: catalogoEsp.get(e.id)?.duracionTurnoEnMins,
    }));
    const pra = (medico.practicas || []).map((p) => ({
      id: p.id,
      tipo: 'Práctica',
      categoria: 'Práctica',
      nombre: p.nombre,
      duracion: catalogoPra.get(p.id)?.duracionTurnoEnMins,
    }));
    return [...esp, ...pra];
  }, [medico, catalogos.especialidades, catalogos.practicas]);

  const serviciosFiltrados = useMemo(() => {
    if (tabServicios === 'Todos') return servicios;
    const categoria = CATEGORIA_TAB_MAP[tabServicios] ?? tabServicios;
    return servicios.filter((s) => s.categoria === categoria);
  }, [servicios, tabServicios]);

  
  const serviciosDisponiblesParaAgregar = useMemo(() => {
    const yaTiene = new Set(servicios.map((s) => s.id));
    const esp = catalogos.especialidades
      .filter((e) => !yaTiene.has(e.id))
      .map((e) => ({ id: e.id, nombre: e.nombre, tipo: 'Especialidad' }));
    const pra = catalogos.practicas
      .filter((p) => !yaTiene.has(p.id))
      .map((p) => ({ id: p.id, nombre: p.nombre, codigo: p.codigo, tipo: 'Práctica' }));
    return [...esp, ...pra];
  }, [servicios, catalogos.especialidades, catalogos.practicas]);

  const stats = useMemo(() => {
    if (!medico) return { sedesActivas: 0, bloquesHorarios: 0, serviciosActivos: 0 };
    const sedesUnicas = new Set((medico.disponibilidades || []).map((d) => d.sede?.id).filter(Boolean));
    return {
      sedesActivas: sedesUnicas.size,
      bloquesHorarios: (medico.disponibilidades || []).length,
      serviciosActivos: servicios.length,
    };
  }, [medico, servicios]);

  return {
    medico,
    cargando: cargando || catalogos.cargando,
    error,

    disponibilidad: disponibilidadOrdenada,
    serviciosFiltrados,
    tabServicios,
    setTabServicios,

    agregarDisponibilidad,
    editarDisponibilidad,
    eliminarDisponibilidad,
    agregarServicio,
    eliminarServicio,

    stats,
    sedes: medico?.sedes || [],
    serviciosDisponiblesParaAgregar,
  };
}