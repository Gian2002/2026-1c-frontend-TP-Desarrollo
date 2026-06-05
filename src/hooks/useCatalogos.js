import { useEffect, useState } from 'react';

import {
  getPacientes,
  getMedicos,
  getEspecialidades,
  getPracticas,
  getSedes,
} from '../api/catalogos';
import { mensajeDeError } from '../api/client';

const FUENTES = [
  ['pacientes', getPacientes],
  ['medicos', getMedicos],
  ['especialidades', getEspecialidades],
  ['practicas', getPracticas],
  ['sedes', getSedes],
];

// Carga los catálogos para los filtros y el selector de paciente.
// Resiliente: cada catálogo se resuelve por separado, así un endpoint caído
// (p. ej. /especialidades) no rompe el resto.
export default function useCatalogos() {
  const [estado, setEstado] = useState({
    cargando: true,
    pacientes: [],
    medicos: [],
    especialidades: [],
    practicas: [],
    sedes: [],
    errores: {},
  });

  useEffect(() => {
    let activo = true;

    Promise.allSettled(FUENTES.map(([, fn]) => fn())).then((resultados) => {
      if (!activo) return;

      const next = {
        cargando: false,
        pacientes: [],
        medicos: [],
        especialidades: [],
        practicas: [],
        sedes: [],
        errores: {},
      };

      resultados.forEach((resultado, i) => {
        const clave = FUENTES[i][0];
        if (resultado.status === 'fulfilled' && Array.isArray(resultado.value)) {
          next[clave] = resultado.value;
        } else {
          next.errores[clave] = mensajeDeError(resultado.reason, 'No se pudo cargar.');
        }
      });

      setEstado(next);
    });

    return () => {
      activo = false;
    };
  }, []);

  return estado;
}
