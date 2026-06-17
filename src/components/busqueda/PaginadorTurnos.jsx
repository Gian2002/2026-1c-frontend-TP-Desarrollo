import Icon from '../icon/Icon';

import './PaginadorTurnos.css';

// Construye la lista de páginas a mostrar con elipsis (1 … 4 5 6 … 12).
function construirPaginas(actual, total) {
  const numeros = new Set([1, total, actual, actual - 1, actual + 1]);
  const ordenadas = [...numeros].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b);

  const salida = [];
  let previo = 0;
  for (const n of ordenadas) {
    if (n - previo > 1) salida.push('...');
    salida.push(n);
    previo = n;
  }
  return salida;
}

export default function PaginadorTurnos({ page, totalPaginas, onCambiar }) {
  if (!totalPaginas || totalPaginas <= 1) return null;

  const paginas = construirPaginas(page, totalPaginas);

  return (
    <nav className="paginador" aria-label="Paginación de turnos">
      <button
        type="button"
        className="paginador__btn"
        onClick={() => onCambiar(page - 1)}
        disabled={page <= 1}
        aria-label="Página anterior"
      >
        <Icon name="chevronLeft" size={16} />
      </button>

      {paginas.map((p, i) =>
        p === '...' ? (
          <span key={`gap-${i}`} className="paginador__gap">
            …
          </span>
        ) : (
          <button
            key={p}
            type="button"
            className={`paginador__btn${p === page ? ' is-active' : ''}`}
            onClick={() => onCambiar(p)}
            aria-current={p === page ? 'page' : undefined}
          >
            {p}
          </button>
        )
      )}

      <button
        type="button"
        className="paginador__btn"
        onClick={() => onCambiar(page + 1)}
        disabled={page >= totalPaginas}
        aria-label="Página siguiente"
      >
        <Icon name="chevronRight" size={16} />
      </button>
    </nav>
  );
}
