import { useState, useEffect } from 'react';

import Modal  from '../modal/Modal';
import Button from '../../button/Button';

import './AgregarDisponibilidadModal.css';

const DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

const HORAS_INICIO = Array.from({ length: 11 }, (_, i) => String(i + 8).padStart(2, '0'));
const HORAS_FIN    = Array.from({ length: 12 }, (_, i) => String(i + 8).padStart(2, '0'));
const MINUTOS      = ['00', '15', '30', '45'];

const FORM_INICIAL = {
  dia:         '',
  horaInicioH: '09',
  horaInicioM: '00',
  horaFinH:    '13',
  horaFinM:    '00',
  modalidad:   'Presencial',
  sede:        '',
  servicio:    '',
};

function parsearDisponibilidad(disp) {
  if (!disp) return FORM_INICIAL;
  const [inicio, fin]          = disp.horario.split(' a ');
  const [horaInicioH, horaInicioM] = inicio.split(':');
  const [horaFinH,    horaFinM]    = fin.split(':');
  return {
    dia:         disp.dia,
    horaInicioH,
    horaInicioM,
    horaFinH,
    horaFinM,
    modalidad:   disp.modalidad,
    sede:        disp.sede,
    servicio:    disp.servicio,
  };
}

function validar(form) {
  const errores = {};
  if (!form.dia)      errores.dia      = 'Seleccioná un día';
  if (!form.sede)     errores.sede     = 'Seleccioná una sede';
  if (!form.servicio) errores.servicio = 'Elegí un servicio';

  const inicio = `${form.horaInicioH}:${form.horaInicioM}`;
  const fin    = `${form.horaFinH}:${form.horaFinM}`;
  if (fin <= inicio)
    errores.horaFin = 'El horario fin debe ser posterior al inicio';

  return errores;
}

export default function AgregarDisponibilidadModal({
  open,
  onClose,
  onConfirm,
  disponibilidadAEditar = null,
  sedes    = [],
  servicios = [],
}) {
  const [form,    setForm]    = useState(FORM_INICIAL);
  const [errores, setErrores] = useState({});

  const modoEditar = disponibilidadAEditar !== null;

  useEffect(() => {
    if (open) {
      setForm(parsearDisponibilidad(disponibilidadAEditar));
      setErrores({});
    }
  }, [open, disponibilidadAEditar]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => {
      const nuevo = { ...prev, [name]: value };

      if (name === 'horaInicioH' || name === 'horaInicioM') {
        const inicio = `${nuevo.horaInicioH}:${nuevo.horaInicioM}`;
        const fin    = `${nuevo.horaFinH}:${nuevo.horaFinM}`;
        if (fin <= inicio) {
          nuevo.horaFinH = value > '17' ? '19' : String(Number(nuevo.horaInicioH) + 1).padStart(2, '0');
          nuevo.horaFinM = '00';
        }
      }

      if (name === 'horaFinH' && value === '19') {
        nuevo.horaFinM = '00';
      }

      return nuevo;
    });

    if (errores[name] || errores.horaFin) {
      setErrores((prev) => ({ ...prev, [name]: undefined, horaFin: undefined }));
    }
  };

  const resetear = () => { setForm(FORM_INICIAL); setErrores({}); };

  const handleGuardar = () => {
    const nuevosErrores = validar(form);
    if (Object.keys(nuevosErrores).length > 0) {
      setErrores(nuevosErrores);
      return;
    }
    onConfirm({
      ...form,
      horario: `${form.horaInicioH}:${form.horaInicioM} a ${form.horaFinH}:${form.horaFinM}`,
    });
    resetear();
    onClose();
  };

  const handleClose = () => { resetear(); onClose(); };

  const inputClass = (campo) =>
    `agregar-disp__input${errores[campo] ? ' agregar-disp__input--error' : ''}`;

  const horasFinDisponibles  = HORAS_FIN.filter((h) => h >= form.horaInicioH);
  const minutosFinDisponibles = form.horaFinH === '19' ? ['00'] : MINUTOS;

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title={modoEditar ? 'Editar disponibilidad' : 'Agregar disponibilidad'}
      width={520}
      footer={
        <>
          <Button variant="secondary" onClick={handleClose}>Cancelar</Button>
          <Button variant="primary" onClick={handleGuardar}>
            {modoEditar ? 'Guardar cambios' : 'Guardar disponibilidad'}
          </Button>
        </>
      }
    >
      <div className="agregar-disp__form">
        <p className="agregar-disp__subtitle sm-caption sm-muted">
          {modoEditar
            ? 'Modificá los datos del bloque horario de atención.'
            : 'Ingresá los datos para abrir un nuevo bloque horario de atención.'}
        </p>

        <div className="agregar-disp__group">
          <label className="agregar-disp__label">Día de la semana</label>
          <select name="dia" className={inputClass('dia')} value={form.dia} onChange={handleChange}>
            <option value="" disabled>Seleccioná un día</option>
            {DIAS.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
          {errores.dia && <span className="agregar-disp__error">{errores.dia}</span>}
        </div>

        <div className="agregar-disp__row">
          <div className="agregar-disp__group">
            <label className="agregar-disp__label">Horario inicio</label>
            <div className="agregar-disp__time-row">
              <select name="horaInicioH" className="agregar-disp__input" value={form.horaInicioH} onChange={handleChange}>
                {HORAS_INICIO.map((h) => <option key={h} value={h}>{h}</option>)}
              </select>
              <span className="agregar-disp__time-sep">:</span>
              <select name="horaInicioM" className="agregar-disp__input" value={form.horaInicioM} onChange={handleChange}>
                {MINUTOS.map((m) => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>
          </div>

          <div className="agregar-disp__group">
            <label className="agregar-disp__label">Horario fin</label>
            <div className="agregar-disp__time-row">
              <select name="horaFinH" className={inputClass('horaFin')} value={form.horaFinH} onChange={handleChange}>
                {horasFinDisponibles.map((h) => <option key={h} value={h}>{h}</option>)}
              </select>
              <span className="agregar-disp__time-sep">:</span>
              <select name="horaFinM" className={inputClass('horaFin')} value={form.horaFinM} onChange={handleChange}>
                {minutosFinDisponibles.map((m) => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>
            {errores.horaFin && <span className="agregar-disp__error">{errores.horaFin}</span>}
          </div>
        </div>

        <div className="agregar-disp__row">
          <div className="agregar-disp__group">
            <label className="agregar-disp__label">Modalidad</label>
            <select name="modalidad" className={inputClass('modalidad')} value={form.modalidad} onChange={handleChange}>
              <option value="Presencial">Presencial</option>
              <option value="Virtual">Virtual</option>
            </select>
          </div>
          <div className="agregar-disp__group">
            <label className="agregar-disp__label">Sede</label>
            <select name="sede" className={inputClass('sede')} value={form.sede} onChange={handleChange}>
              <option value="" disabled>Seleccioná la sede</option>
              {sedes.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            {errores.sede && <span className="agregar-disp__error">{errores.sede}</span>}
          </div>
        </div>

        <div className="agregar-disp__group">
          <label className="agregar-disp__label">Servicio asociado</label>
          <select name="servicio" className={inputClass('servicio')} value={form.servicio} onChange={handleChange}>
            <option value="" disabled>Elegí un servicio</option>
            {servicios.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          {errores.servicio && <span className="agregar-disp__error">{errores.servicio}</span>}
        </div>

      </div>
    </Modal>
  );
}