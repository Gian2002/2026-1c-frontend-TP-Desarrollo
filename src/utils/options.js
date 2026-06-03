export function crearOptionsDesdeValores(valores = [], labelTodos = 'Todos') {
  const valoresUnicos = [...new Set(valores.filter(Boolean))];

  return [
    { value: 'Todos', label: labelTodos },
    ...valoresUnicos.map((valor) => ({
      value: valor,
      label: valor,
    })),
  ];
}