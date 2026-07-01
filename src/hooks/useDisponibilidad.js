import { useCallback, useEffect, useMemo, useState } from 'react';

import { useSession } from '../contexts/SessionContext';
import useCatalogos from './useCatalogos';
import { getMedicoPorId, actualizarMedico } from '../api/medicos';
import { getPerfilMedicoDeUsuario } from '../api/usuarios';
import { mensajeDeError } from '../api/client';
import { ORDEN_DIAS } from '../utils/diasSemana';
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

export default function useDisponibilidad() {
  const { user } = useSession();
  const usuarioId = user?.usuarioId || user?.id || user?.sub;
  const catalogos = useCatalogos();

  const [medico, setMedico] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const [tabServicios, setTabServicios] = useState('Todos');

  // Trae el médico logueado completo (con disponibilidades, especialidades y
  // prácticas). Reutilizada por la carga inicial y tras cada mutación para
  // refrescar el estado sin depender del shape de respuesta de cada endpoint.
  const cargarMedico = useCallback(() => {
    if (!usuarioId) return Promise.resolve(null);
    return getPerfilMedicoDeUsuario(usuarioId)
      .then((perfilUsuario) => getMedicoPorId(perfilUsuario.perfilId))
      .then((propio) => {
        setMedico(propio);
        return propio;
      });
  }, [usuarioId]);

  useEffect(() => {
    let activo = true;

    if (!usuarioId) {
      setMedico(null);
      setCargando(false);
      setError('No se pudo identificar al médico logueado.');
      return undefined;
    }

    setCargando(true);
    setError(null);

    cargarMedico()
      .catch((error) => {
        if (!activo) return;
        console.error('Error al cargar el médico:', error);
        setMedico(null);
        setError(mensajeDeError(error, 'No se pudo cargar la disponibilidad.'));
      })
      .finally(() => {
        if (activo) setCargando(false);
      });

    return () => {
      activo = false;
    };
  }, [usuarioId, cargarMedico]);


  const armarBloque = (datos) => ({
  diaSemana: datos.diaSemana,
  horaDesde: datos.horaDesde,
  horaHasta: datos.horaHasta,
  sede: datos.sedeId,          
  ...(datos.especialidadId ? { especialidad: datos.especialidadId } : {}),  
  ...(datos.practicaId ? { practica: datos.practicaId } : {}),              
});

  // Las mutaciones devuelven la promesa (para que el modal muestre error inline
  // y cierre solo si tuvo éxito) y re-fetchean el médico para refrescar el estado.
  const agregarDisponibilidad = (datos) => {
    if (!medico) return Promise.resolve();
    return agregarDisponibilidades(medico.id, [armarBloque(datos)])
      .then(() => cargarMedico());
  };

  const eliminarDisponibilidad = (bloque) => {
    if (!medico) return Promise.resolve();
    return eliminarDisponibilidadApi(medico.id, bloque.id)
      .then(() => cargarMedico());
  };

  // Alta primero, baja después: si el alta falla (p. ej. sede/servicio inválido)
  // el bloque original queda intacto en vez de perderse.
  const editarDisponibilidad = (bloqueViejo, datosNuevos) => {
    if (!medico) return Promise.resolve();
    return agregarDisponibilidades(medico.id, [armarBloque(datosNuevos)])
      .then(() => eliminarDisponibilidadApi(medico.id, bloqueViejo.id))
      .then(() => cargarMedico());
  };

  const agregarServicio = ({ nombre, codigo, tipo }) => {
    if (!medico) return Promise.resolve();
    const accion = tipo === 'Especialidad'
      ? agregarEspecialidadMedico(medico.id, nombre)
      : agregarPracticaMedico(medico.id, codigo);
    return accion.then(() => cargarMedico());
  };

  const eliminarServicio = ({ id, tipo }) => {
    if (!medico) return Promise.resolve();
    const accion = tipo === 'Especialidad'
      ? eliminarEspecialidadMedico(medico.id, id)
      : eliminarPracticaMedico(medico.id, id);
    return accion.then(() => cargarMedico());
  };

  // Las sedes no tienen endpoint de alta/baja por médico (a diferencia de
  // especialidades y prácticas). Se gestionan reenviando la lista completa de
  // ids con PUT /medicos/:id, que hace un update parcial del campo `sedes`.
  const idsSedesActuales = () =>
    (medico?.sedes || []).map((s) => String(s.id));

  const agregarSede = (sedeId) => {
    if (!medico) return Promise.resolve();
    const ids = idsSedesActuales();
    if (ids.includes(String(sedeId))) return Promise.resolve();
    return actualizarMedico(medico.id, { sedes: [...ids, String(sedeId)] })
      .then(() => cargarMedico());
  };

  const eliminarSede = (sede) => {
    if (!medico) return Promise.resolve();
    const ids = idsSedesActuales().filter((id) => id !== String(sede.id));
    return actualizarMedico(medico.id, { sedes: ids })
      .then(() => cargarMedico());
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

  // Sedes propias del médico, enriquecidas con la dirección del catálogo
  // (el DTO embebido del médico solo trae id y nombre).
  const sedes = useMemo(() => {
    const catalogoSedes = new Map(catalogos.sedes.map((s) => [String(s.id), s]));
    return (medico?.sedes || []).map((s) => ({
      id: s.id,
      nombre: s.nombre,
      direccion: catalogoSedes.get(String(s.id))?.direccion,
    }));
  }, [medico, catalogos.sedes]);

  // Sedes del catálogo que el médico todavía no tiene asociadas.
  const sedesDisponiblesParaAgregar = useMemo(() => {
    const yaTiene = new Set((medico?.sedes || []).map((s) => String(s.id)));
    return catalogos.sedes.filter((s) => !yaTiene.has(String(s.id)));
  }, [medico, catalogos.sedes]);

  // Ids de sedes referenciadas por alguna disponibilidad: no se pueden quitar
  // sin dejar disponibilidades apuntando a una sede que el médico ya no tiene.
  const sedesEnUso = useMemo(
    () => new Set((medico?.disponibilidades || []).map((d) => String(d.sede?.id)).filter(Boolean)),
    [medico]
  );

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
    servicios,
    serviciosFiltrados,
    tabServicios,
    setTabServicios,

    agregarDisponibilidad,
    editarDisponibilidad,
    eliminarDisponibilidad,
    agregarServicio,
    eliminarServicio,
    agregarSede,
    eliminarSede,

    stats,
    sedes,
    sedesDisponiblesParaAgregar,
    sedesEnUso,
    serviciosDisponiblesParaAgregar,
  };
}