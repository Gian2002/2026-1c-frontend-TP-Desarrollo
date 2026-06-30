import { Stethoscope, Activity, BarChart3 } from 'lucide-react';

import './ResumenCards.css';

import Card from '../card/Card';

function CategoriaCard({ icon: Icon, titulo, items }) {
  return (
    <Card className="home-medico__cat">
      <h3 className="sm-h3"><Icon size={18} /> {titulo}</h3>
      {items.length === 0 ? (
        <p className="home-medico__cat-empty">No hay {titulo.toLowerCase()} agregadas.</p>
      ) : (
        <ul className="home-medico__cat-list">
          {items.map((item, i) => <li key={i}>{item}</li>)}
        </ul>
      )}
    </Card>
  );
}

function ResumenCard({ resumen }) {
  return (
    <Card className="home-medico__cat">
      <h3 className="sm-h3"><BarChart3 size={18} /> Resumen semanal</h3>
      <ul className="home-medico__resumen-list">
        <li>
          <span className="sm-muted">Turnos reservados esta semana</span>
          <strong>{resumen.reservados}</strong>
        </li>
        <li>
          <span className="sm-muted">Próximo turno</span>
          <strong>{resumen.proximoTurno}</strong>
        </li>
      </ul>
    </Card>
  );
}

export default function ResumenCards({ especialidades, practicas, resumen }) {
  return (
    <div className="home-medico__cards-row">
      <CategoriaCard icon={Stethoscope} titulo="Especialidades" items={especialidades} />
      <CategoriaCard icon={Activity} titulo="Prácticas" items={practicas} />
      <ResumenCard resumen={resumen} />
    </div>
  );
}
