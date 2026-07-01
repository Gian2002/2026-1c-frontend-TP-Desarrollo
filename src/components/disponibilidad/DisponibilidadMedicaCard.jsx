import { useMemo } from 'react';
import { MapPin, Pencil, Trash2, Info } from 'lucide-react';

import Card from '../card/Card';
import Button from '../button/Button';
import Icon from '../icon/Icon';

import './DisponibilidadMedicaCard.css';

const DIA_LABELS = {
  LUNES:     'Lunes',
  MARTES:    'Martes',
  MIERCOLES: 'Miércoles',
  JUEVES:    'Jueves',
  VIERNES:   'Viernes',
  SABADO:    'Sábado',
  DOMINGO:   'Domingo',
};

function claveBloque(row) {
  return `${row.diaSemana}-${row.horaDesde}-${row.horaHasta}`;
}

function agruparPorDia(disponibilidad) {
  const grupos = [];
  let grupoActual = null;

  disponibilidad.forEach((row) => {
    if (!grupoActual || grupoActual.dia !== row.diaSemana) {
      grupoActual = { dia: row.diaSemana, bloques: [] };
      grupos.push(grupoActual);
    }
    grupoActual.bloques.push(row);
  });

  return grupos;
}

export default function TablaDisponibilidad({
  disponibilidad,
  onAgregar,
  onEditar,
  onEliminar,
}) {
  const grupos = useMemo(() => agruparPorDia(disponibilidad), [disponibilidad]);

  return (
    <Card className="tabla-disp">
      <div className="tabla-disp__header">
        <div className="tabla-disp__titulo-grupo">
          <span className="tabla-disp__titulo-icon"><MapPin size={20} aria-hidden="true" /></span>
          <h2 className="sm-h2" id="disp-medica-titulo">Disponibilidad médica</h2>
        </div>
        <Button variant="secondary" iconLeft="plus" onClick={onAgregar}>
          Agregar disponibilidad
        </Button>
      </div>

      {grupos.length === 0 ? (
        <div className="tabla-disp__vacio">
          <Icon name="calendar" size={22} />
          <p>No tenés disponibilidades agregadas.</p>
        </div>
      ) : (
        <>
          <div className="tabla-disp__wrap">
            <table className="tabla-disp__tabla" aria-labelledby="disp-medica-titulo">
              <thead>
                <tr>
                  <th scope="col">Día</th>
                  <th scope="col">Horario</th>
                  <th scope="col">Sede</th>
                  <th scope="col">Servicio asociado</th>
                  <th scope="col">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {grupos.map((grupo) => (
                  grupo.bloques.map((row, i) => (
                    <tr key={claveBloque(row)} className={i === 0 ? 'tabla-disp__tr-nuevo-dia' : ''}>
                      {i === 0 && (
                        <td className="tabla-disp__td-dia" rowSpan={grupo.bloques.length}>
                          {DIA_LABELS[grupo.dia] || grupo.dia}
                        </td>
                      )}
                      <td>{row.horaDesde} a {row.horaHasta}</td>
                      <td>
                        <span className="tabla-disp__sede">
                          <MapPin size={20} aria-hidden="true" />
                          {row.sede?.nombre}
                        </span>
                      </td>
                      <td>{row.especialidad?.nombre || row.practica?.nombre}</td>
                      <td>
                        <div className="tabla-disp__acciones">
                          <button
                            type="button"
                            className="tabla-disp__btn-edit"
                            onClick={() => onEditar(row)}
                            aria-label={`Editar disponibilidad del ${DIA_LABELS[row.diaSemana] || row.diaSemana}`}
                          >
                            <Pencil size={20} aria-hidden="true" /> Editar
                          </button>
                          <button
                            type="button"
                            className="tabla-disp__btn-del"
                            onClick={() => onEliminar(row)}
                            aria-label={`Eliminar disponibilidad del ${DIA_LABELS[row.diaSemana] || row.diaSemana}`}
                          >
                            <Trash2 size={20} aria-hidden="true" /> Eliminar
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ))}
              </tbody>
            </table>
          </div>

          <p className="tabla-disp__nota sm-caption sm-muted">
            <Info size={14} /> Los cambios impactan solo en nuevos turnos.
          </p>
        </>
      )}
    </Card>
  );
}