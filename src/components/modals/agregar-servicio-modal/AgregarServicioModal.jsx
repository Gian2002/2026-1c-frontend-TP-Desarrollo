import { useState, useEffect } from 'react';

import Modal  from '../modal/Modal';
import Button from '../../button/Button';
import { mensajeDeError } from '../../../api/client';

import './AgregarServicioModal.css';

const FORM_INICIAL = { servicioValue: '' };

function validar(form) {
  const errores = {};
  if (!form.servicioValue) errores.servicio = 'Seleccioná un servicio';
  return errores;
}

export default function AgregarServicioModal({
  open,
  onClose,
  onConfirm,
  servicios = [], 
}) {
  const [form,      setForm]      = useState(FORM_INICIAL);
  const [errores,   setErrores]   = useState({});
  const [guardando, setGuardando] = useState(false);
  const [errorGuardar, setErrorGuardar] = useState(null);

  useEffect(() => {
    if (open) {
      setForm(FORM_INICIAL);
      setErrores({});
      setGuardando(false);
      setErrorGuardar(null);
    }
  }, [open]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errores[name]) setErrores((prev) => ({ ...prev, [name]: undefined }));
  };

  const resetear = () => { setForm(FORM_INICIAL); setErrores({}); };

  const handleGuardar = () => {
    const nuevosErrores = validar(form);
    if (Object.keys(nuevosErrores).length > 0) {
      setErrores(nuevosErrores);
      return;
    }

    const servicio = JSON.parse(form.servicioValue);
    setGuardando(true);
    setErrorGuardar(null);
    Promise.resolve(onConfirm(servicio))
      .then(() => {
        setGuardando(false);
        resetear();
        onClose();
      })
      .catch((e) => {
        setGuardando(false);
        setErrorGuardar(mensajeDeError(e, 'No se pudo agregar el servicio.'));
      });
  };

  const handleClose = () => {
    if (guardando) return;
    resetear();
    onClose();
  };

  const inputClass = (campo) =>
    `agregar-serv__input${errores[campo] ? ' agregar-serv__input--error' : ''}`;

  const opciones = servicios.map((s) => ({
    value: JSON.stringify({ id: s.id, nombre: s.nombre, codigo: s.codigo, tipo: s.tipo }),
    label: `${s.nombre} (${s.tipo})`,
  }));

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title="Agregar servicio"
      width={480}
      footer={
        <>
          <Button variant="secondary" onClick={handleClose} disabled={guardando}>Cancelar</Button>
          <Button variant="primary" onClick={handleGuardar} disabled={guardando}>
            {guardando ? 'Agregando...' : 'Agregar servicio'}
          </Button>
        </>
      }
    >
      <div className="agregar-serv__form">
        <p className="agregar-serv__subtitle sm-caption sm-muted">
          Elegí, de los servicios disponibles, cuál querés empezar a ofrecer.
        </p>

        <div className="agregar-serv__group">
          <label className="agregar-serv__label">Servicio</label>
          <select
            name="servicioValue"
            className={inputClass('servicio')}
            value={form.servicioValue}
            onChange={handleChange}
          >
            <option value="" disabled>Seleccioná un servicio</option>
            {opciones.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          {errores.servicio && <span className="agregar-serv__error">{errores.servicio}</span>}
          {opciones.length === 0 && (
            <span className="agregar-serv__error">
              Ya ofrecés todos los servicios disponibles del catálogo.
            </span>
          )}
        </div>

        {errorGuardar && (
          <p className="agregar-serv__error" role="alert">{errorGuardar}</p>
        )}
      </div>
    </Modal>
  );
}