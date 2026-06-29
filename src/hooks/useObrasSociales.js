import { useCallback, useEffect, useMemo, useState } from 'react';

import { getObrasSociales } from '../api/catalogos';

// Obras sociales del backend con sus planes. Devuelve opciones listas para los <Select>
// (value = id, label = nombre) y helpers para resolver planes por obra social.
export default function useObrasSociales() {
  const [obrasSociales, setObrasSociales] = useState([]);

  useEffect(() => {
    let activo = true;

    getObrasSociales()
      .then((data) => {
        if (activo) setObrasSociales(Array.isArray(data) ? data : []);
      })
      .catch((error) => {
        console.error('No se pudieron cargar las obras sociales:', error);
        if (activo) setObrasSociales([]);
      });

    return () => {
      activo = false;
    };
  }, []);

  const obrasSocialesOptions = useMemo(
    () =>
      obrasSociales.map((obraSocial) => ({
        value: obraSocial.id,
        label: obraSocial.nombre,
      })),
    [obrasSociales]
  );

  const getObraSocialById = useCallback(
    (id) => obrasSociales.find((obraSocial) => obraSocial.id === id),
    [obrasSociales]
  );

  const getPlanesByObraSocialId = useCallback(
    (id) => {
      const obraSocial = getObraSocialById(id);
      if (!obraSocial) return [];

      return (obraSocial.planes || []).map((plan) => ({
        value: plan.id,
        label: plan.nombre,
      }));
    },
    [getObraSocialById]
  );

  return {
    obrasSociales,
    obrasSocialesOptions,
    getObraSocialById,
    getPlanesByObraSocialId,
  };
}
