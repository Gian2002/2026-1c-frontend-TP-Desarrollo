import { useMemo, useState } from 'react';

import Card from '../card/Card';
import Button from '../button/Button';
import Select from '../form/Select';
import Input from '../form/Input';
import Icon from '../icon/Icon';

import './AsistenteBusqueda.css';

const PASOS = ['Sede', 'Servicio', 'Médico', 'Fechas'];
const PASO_SERVICIO = 1; // único paso obligatorio

export const SELECCION_INICIAL = {
  sedeId: '',
  servicioValue: '', // 'esp:<id>' | 'pra:<id>' (obligatorio)
  medicoId: '',
  fechaDesde: '',
  fechaHasta: '',
};

function dedupePorId(items) {
  const vistos = new Map();
  for (const i of items) if (i && !vistos.has(i.id)) vistos.set(i.id, i);
  return [...vistos.values()];
}

export default function AsistenteBusqueda({ catalogos, valorInicial = SELECCION_INICIAL, onBuscar }) {
  const [paso, setPaso] = useState(0);
  const [seleccion, setSeleccion] = useState(valorInicial);
  const [intentoSinServicio, setIntentoSinServicio] = useState(false);

  // Médicos de la sede elegida (base para servicios y para el paso de médico).
  const medicosDeSede = useMemo(() => {
    if (!seleccion.sedeId) return catalogos.medicos;
    return catalogos.medicos.filter((m) =>
      (m.sedes || []).some((s) => s.id === seleccion.sedeId)
    );
  }, [catalogos.medicos, seleccion.sedeId]);

  // Servicios (especialidades + prácticas) según la sede; si no hay sede, todo el catálogo.
  const servicios = useMemo(() => {
    let esp;
    let pra;
    if (seleccion.sedeId) {
      esp = dedupePorId(medicosDeSede.flatMap((m) => m.especialidades || []));
      pra = dedupePorId(medicosDeSede.flatMap((m) => m.practicas || []));
    } else {
      esp = catalogos.especialidades;
      pra = catalogos.practicas;
    }
    return [
      ...esp.map((e) => ({ value: `esp:${e.id}`, label: e.nombre })),
      ...pra.map((p) => ({ value: `pra:${p.id}`, label: p.nombre })),
    ];
  }, [catalogos, medicosDeSede, seleccion.sedeId]);

  // Médicos según sede + servicio elegido.
  const medicos = useMemo(() => {
    let lista = medicosDeSede;
    if (seleccion.servicioValue.startsWith('esp:')) {
      const id = seleccion.servicioValue.slice(4);
      lista = lista.filter((m) => (m.especialidades || []).some((e) => e.id === id));
    } else if (seleccion.servicioValue.startsWith('pra:')) {
      const id = seleccion.servicioValue.slice(4);
      lista = lista.filter((m) => (m.practicas || []).some((p) => p.id === id));
    }
    return lista;
  }, [medicosDeSede, seleccion.servicioValue]);

  // Cambiar un paso anterior resetea los posteriores que dependen de él.
  const cambiarSede = (e) =>
    setSeleccion((s) => ({ ...s, sedeId: e.target.value, servicioValue: '', medicoId: '' }));
  const cambiarServicio = (e) => {
    setSeleccion((s) => ({ ...s, servicioValue: e.target.value, medicoId: '' }));
    setIntentoSinServicio(false);
  };
  const cambiarMedico = (e) => setSeleccion((s) => ({ ...s, medicoId: e.target.value }));
  const cambiarCampo = (campo) => (e) =>
    setSeleccion((s) => ({ ...s, [campo]: e.target.value }));

  const esUltimo = paso === PASOS.length - 1;
  const servicioFaltante = !seleccion.servicioValue;

  const handleSiguiente = () => {
    if (paso === PASO_SERVICIO && servicioFaltante) {
      setIntentoSinServicio(true);
      return;
    }
    setPaso((p) => p + 1);
  };

  const contenido = [
    <Select
      key="sede"
      label="¿En qué sede?"
      options={[
        { value: '', label: 'Cualquier sede' },
        ...catalogos.sedes.map((s) => ({ value: s.id, label: s.nombre })),
      ]}
      value={seleccion.sedeId}
      onChange={cambiarSede}
    />,
    <Select
      key="servicio"
      label="¿Qué especialidad o práctica? (obligatorio)"
      placeholder="Elegí una especialidad o práctica"
      options={servicios}
      value={seleccion.servicioValue}
      onChange={cambiarServicio}
      error={
        intentoSinServicio && servicioFaltante
          ? 'Tenés que elegir una especialidad o práctica para continuar.'
          : catalogos.errores?.especialidades
          ? 'Especialidades no disponibles; podés elegir una práctica.'
          : undefined
      }
    />,
    <Select
      key="medico"
      label="¿Con qué médico?"
      options={[
        { value: '', label: 'Cualquier médico' },
        ...medicos.map((m) => ({ value: m.id, label: m.nombre })),
      ]}
      value={seleccion.medicoId}
      onChange={cambiarMedico}
    />,
    <div key="fechas" className="asistente__fechas">
      <Input label="Desde" type="date" value={seleccion.fechaDesde} onChange={cambiarCampo('fechaDesde')} />
      <Input label="Hasta" type="date" value={seleccion.fechaHasta} onChange={cambiarCampo('fechaHasta')} />
      <p className="asistente__hint">Dejá las fechas vacías para buscar en cualquier momento.</p>
    </div>,
  ];

  return (
    <Card className="asistente">
      <ol className="asistente__steps" aria-label="Progreso de la búsqueda">
        {PASOS.map((titulo, i) => {
          const estado = i < paso ? 'completado' : i === paso ? 'actual' : 'pendiente';
          return (
            <li
              key={titulo}
              className={`asistente__step${i === paso ? ' is-active' : ''}${i < paso ? ' is-done' : ''}`}
            >
              <button
                type="button"
                onClick={() => i <= paso && setPaso(i)}
                disabled={i > paso}
                aria-current={i === paso ? 'step' : undefined}
                aria-label={`Paso ${i + 1} de ${PASOS.length}: ${titulo} (${estado})`}
              >
                <span className="asistente__step-num" aria-hidden="true">
                  {i < paso ? <Icon name="check" size={14} /> : i + 1}
                </span>
                {titulo}
              </button>
            </li>
          );
        })}
      </ol>

      <div className="asistente__body">{contenido[paso]}</div>

      <div className="asistente__nav">
        {paso > 0 ? (
          <Button variant="ghost" iconLeft="chevronLeft" onClick={() => setPaso((p) => p - 1)}>
            Atrás
          </Button>
        ) : (
          <span />
        )}

        {esUltimo ? (
          <Button variant="primary" iconLeft="search" onClick={() => onBuscar(seleccion)}>
            Buscar turnos
          </Button>
        ) : (
          <Button variant="primary" iconRight="chevronRight" onClick={handleSiguiente}>
            Siguiente
          </Button>
        )}
      </div>
    </Card>
  );
}
