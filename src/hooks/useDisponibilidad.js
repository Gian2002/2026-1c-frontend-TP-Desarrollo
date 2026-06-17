import { useState, useMemo } from 'react';

const MEDICO_MOCK = {
  nombre: 'Dra. Camila Torres',
  especialidades: ['Dermatología', 'Clínica médica'],
  matricula: 'M.N. 145982',
};

const SEDES_MOCK = ['Sede Centro', 'Sede Palermo', 'Teleconsulta'];

const DISPONIBILIDAD_INICIAL = [
  { id: '1', dia: 'Lunes',     horario: '09:00 a 13:00', sede: 'Sede Centro',   modalidad: 'Presencial', servicio: 'Dermatología' },
  { id: '2', dia: 'Martes',    horario: '14:00 a 18:00', sede: 'Sede Palermo',  modalidad: 'Presencial', servicio: 'Clínica médica' },
  { id: '3', dia: 'Miércoles', horario: '09:00 a 13:00', sede: 'Sede Centro',   modalidad: 'Presencial', servicio: 'Consulta dermatológica' },
  { id: '4', dia: 'Jueves',    horario: '14:00 a 18:00', sede: 'Sede Palermo',  modalidad: 'Presencial', servicio: 'Dermatología' },
  { id: '5', dia: 'Sábado',    horario: '09:00 a 12:00', sede: 'Teleconsulta',  modalidad: 'Virtual',    servicio: 'Seguimiento' },
];

const SERVICIOS_INICIAL = [
  { id: '1', nombre: 'Dermatología',           categoria: 'Especialidad', duracion: '30 min', sedes: ['Sede Centro', 'Sede Palermo'], estado: 'Activo' },
  { id: '2', nombre: 'Clínica médica',         categoria: 'Especialidad', duracion: '30 min', sedes: ['Sede Centro', 'Sede Palermo'], estado: 'Activo' },
  { id: '3', nombre: 'Control dermatológico',  categoria: 'Práctica',     duracion: '45 min', sedes: ['Sede Centro'],                estado: 'Activo' },
  { id: '4', nombre: 'Consulta dermatológica', categoria: 'Práctica',     duracion: '60 min', sedes: ['Sede Centro'],                estado: 'Activo' },
  { id: '5', nombre: 'Seguimiento',            categoria: 'Práctica',     duracion: '20 min', sedes: ['Teleconsulta'],               estado: 'Activo' },
];

const CATEGORIA_TAB_MAP = {
  'Especialidades': 'Especialidad',
  'Prácticas':      'Práctica',
};

export default function useDisponibilidad() {
  const [disponibilidad, setDisponibilidad] = useState(DISPONIBILIDAD_INICIAL);
  const [servicios, setServicios]           = useState(SERVICIOS_INICIAL);
  const [tabDisponibilidad, setTabDisponibilidad] = useState('Todos');
  const [tabServicios, setTabServicios]           = useState('Todos');

  const disponibilidadFiltrada = useMemo(() => {
    if (tabDisponibilidad === 'Todos') return disponibilidad;
    return disponibilidad.filter((d) => d.modalidad === tabDisponibilidad);
  }, [disponibilidad, tabDisponibilidad]);

  const serviciosFiltrados = useMemo(() => {
    if (tabServicios === 'Todos') return servicios;
    const categoria = CATEGORIA_TAB_MAP[tabServicios] ?? tabServicios;
    return servicios.filter((s) => s.categoria === categoria);
  }, [servicios, tabServicios]);

  const eliminarDisponibilidad = (id) =>
    setDisponibilidad((prev) => prev.filter((d) => d.id !== id));

  const agregarDisponibilidad = (nueva) =>
    setDisponibilidad((prev) => [
      ...prev,
      { ...nueva, id: String(Date.now()) },
    ]);

  const agregarServicio = (nuevo) =>
    setServicios((prev) => [
      ...prev,
      { ...nuevo, id: String(Date.now()) },
    ]);

  const editarServicio = (id, cambios) =>
    setServicios((prev) =>
      prev.map((s) => s.id === id ? { ...s, ...cambios } : s)
    );

  const eliminarServicio = (id) =>
    setServicios((prev) => prev.filter((s) => s.id !== id));

  const editarDisponibilidad = (id, cambios) =>
    setDisponibilidad((prev) =>
      prev.map((d) => d.id === id ? { ...d, ...cambios } : d)
    );

  const stats = useMemo(() => {
    const sedesUnicas = new Set(disponibilidad.map((d) => d.sede));
    return {
      sedesActivas:    sedesUnicas.size,
      bloquesHorarios: disponibilidad.length,
      serviciosActivos: servicios.filter((s) => s.estado === 'Activo').length,
    };
  }, [disponibilidad, servicios]);

  const sedesDisponibles = SEDES_MOCK;

  const serviciosNombres = useMemo(
    () => servicios.map((s) => s.nombre),
    [servicios]
  );

  return {
    medico: MEDICO_MOCK,
    disponibilidadFiltrada,
    serviciosFiltrados,
    tabDisponibilidad,
    setTabDisponibilidad,
    tabServicios,
    setTabServicios,
    eliminarDisponibilidad,
    agregarDisponibilidad,
    editarDisponibilidad,
    eliminarServicio,
    agregarServicio,
    editarServicio,
    stats,
    sedesDisponibles,
    serviciosNombres,
  };
}