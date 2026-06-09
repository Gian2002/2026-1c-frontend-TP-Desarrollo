import { useMemo } from 'react';
import { obrasSocialesMock } from '../mocks/obraSocialesMock';

export default function useObrasSociales() {
  const obrasSociales = obrasSocialesMock;

  const obrasSocialesOptions = useMemo(
    () =>
      obrasSociales.map((obraSocial) => ({
        value: obraSocial.id,
        label: obraSocial.nombre,
      })),
    [obrasSociales]
  );

  const getObraSocialById = (id) =>
    obrasSociales.find((obraSocial) => obraSocial.id === id);

  const getPlanesByObraSocialId = (id) => {
    const obraSocial = getObraSocialById(id);

    if (!obraSocial) return [];

    return obraSocial.planes.map((plan) => ({
      value: plan,
      label: plan,
    }));
  };

  return {
    obrasSociales,
    obrasSocialesOptions,
    getObraSocialById,
    getPlanesByObraSocialId,
  };
}