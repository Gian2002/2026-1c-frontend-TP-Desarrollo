import { useEffect, useState } from 'react';
import Placeholder from './Placeholder';
import PacienteCard from '../components/paciente-card/pacienteCard';
import { obtenerPacienteMock } from '../mocks/pacienteMock.js';

export default function DetallePaciente() {
  const [paciente, setPaciente] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    obtenerPacienteMock()
      .then((data) => {
        setPaciente(data);
      })
      .finally(() => {
        setCargando(false);
      });
  }, []);

  return (
    <Placeholder
      title="Detalle del paciente"
      subtitle="Consultá los datos personales y de cobertura del paciente."
    >
      {cargando && (
        <p className="sm-loading-text">Cargando datos del paciente...</p>
      )}

      {!cargando && paciente && (
        <PacienteCard
          nombre={paciente.nombre}
          dni={paciente.dni}
          edad={paciente.edad}
          obraSocial={paciente.obraSocial}
          plan={paciente.plan}
        />
      )}
    </Placeholder>
  );
}