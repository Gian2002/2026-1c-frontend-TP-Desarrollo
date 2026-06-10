// Estilos en src/styles/pages/MisTurnos.css (.turnos-pagination), página que lo renderiza.
export default function PaginacionTurnos({
  paginaActual,
  totalPaginas,
  onAnterior,
  onSiguiente,
}) {
  return (
    <div className="turnos-pagination">
      <button
        type="button"
        onClick={onAnterior}
        disabled={paginaActual === 1}
      >
        Anterior
      </button>

      <span>
        Página {paginaActual} de {totalPaginas}
      </span>

      <button
        type="button"
        onClick={onSiguiente}
        disabled={paginaActual === totalPaginas}
      >
        Siguiente
      </button>
    </div>
  );
}
