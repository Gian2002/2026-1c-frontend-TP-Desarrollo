import { createContext, useCallback, useContext, useState } from 'react';

import useCarritoTurnos from '../hooks/useCarritoTurnos';

const CarritoContext = createContext(null);

// Carrito de turnos compartido por todo el portal: el estado vive aquí (no en la
// página) para que persista al navegar y el navbar pueda leer la cantidad.
export function CarritoProvider({ children }) {
  const carrito = useCarritoTurnos();
  const [revisionAbierta, setRevisionAbierta] = useState(false);

  const abrirRevision = useCallback(() => setRevisionAbierta(true), []);
  const cerrarRevision = useCallback(() => setRevisionAbierta(false), []);

  return (
    <CarritoContext.Provider value={{ ...carrito, revisionAbierta, abrirRevision, cerrarRevision }}>
      {children}
    </CarritoContext.Provider>
  );
}

export const useCarrito = () => useContext(CarritoContext);
