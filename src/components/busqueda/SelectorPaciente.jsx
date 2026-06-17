import Select from '../form/Select';

import './SelectorPaciente.css';

// Stand-in del login: define "como qué paciente" se busca (necesario para pacienteId
// y para que el backend calcule la cobertura según su plan).
export default function SelectorPaciente({ pacientes, value, onChange, cargando }) {
  const options = pacientes.map((p) => {
    const cobertura = p.plan?.nombre
      ? `${p.obraSocial?.nombre ?? 'OS'} · ${p.plan.nombre}`
      : 'sin plan';
    return { value: p.id, label: `${p.nombre} (${cobertura})` };
  });

  return (
    <div className="selector-paciente">
      <Select
        label="Buscando como"
        options={options}
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={cargando ? 'Cargando pacientes...' : 'Elegí un paciente'}
        disabled={cargando || options.length === 0}
      />
    </div>
  );
}
