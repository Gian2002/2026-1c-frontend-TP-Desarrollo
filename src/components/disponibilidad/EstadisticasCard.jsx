import { MapPin, Clock, Activity } from 'lucide-react';

import Card from '../card/Card';

import './EstadisticasCard.css';

const STATS_CONFIG = [
  { key: 'sedesActivas',     label: 'Sedes activas',     icon: MapPin   },
  { key: 'bloquesHorarios',  label: 'Bloques horarios',  icon: Clock    },
  { key: 'serviciosActivos', label: 'Servicios activos', icon: Activity },
];

export default function EstadisticasCard({ stats }) {
  return (
    <Card className="disp-stats">
      {STATS_CONFIG.map(({ key, label, icon: Icon }) => (
        <div key={key} className="disp-stat-row">
          <div className="disp-stat-row__left">
            <span className="disp-stat-row__icon"><Icon size={18} /></span>
            <span className="disp-stat-row__label">{label}</span>
          </div>
          <div className="disp-stat-row__right">
            <span className="disp-stat-row__value">{stats[key]}</span>
            <span className="disp-stat-row__arrow">›</span>
          </div>
        </div>
      ))}
    </Card>
  );
}