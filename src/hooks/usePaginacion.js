import { useEffect, useMemo, useState } from 'react';

export default function usePaginacion(items = [], itemsPorPagina = 7, dependenciasReset = []) {
  const [paginaActual, setPaginaActual] = useState(1);

  const totalPaginas = Math.max(1, Math.ceil(items.length / itemsPorPagina));

  const itemsPaginados = useMemo(() => {
    const inicio = (paginaActual - 1) * itemsPorPagina;
    return items.slice(inicio, inicio + itemsPorPagina);
  }, [items, paginaActual, itemsPorPagina]);

  // dependenciasReset es un array dinámico provisto por quien usa el hook.
  useEffect(() => {
    setPaginaActual(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependenciasReset);

  useEffect(() => {
    if (paginaActual > totalPaginas) {
      setPaginaActual(totalPaginas);
    }
  }, [paginaActual, totalPaginas]);

  const irPaginaAnterior = () => {
    setPaginaActual((pagina) => Math.max(1, pagina - 1));
  };

  const irPaginaSiguiente = () => {
    setPaginaActual((pagina) => Math.min(totalPaginas, pagina + 1));
  };

  return {
    paginaActual,
    totalPaginas,
    itemsPaginados,
    irPaginaAnterior,
    irPaginaSiguiente,
    setPaginaActual,
  };
}