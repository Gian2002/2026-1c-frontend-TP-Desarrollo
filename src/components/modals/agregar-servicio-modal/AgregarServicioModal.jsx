import { useState, useEffect } from 'react';

import Modal  from '../modal/Modal';
import Button from '../../button/Button';

import './AgregarServicioModal.css';

const CATEGORIAS = ['Especialidad', 'Práctica'];
const DURACIONES = Array.from({ length: 10 }, (_, i) => String(15 + i * 5));
const ESTADOS    = ['Activo', 'Inactivo'];

const FORM_INICIAL = {
  nombre:    '',
  categoria: '',
  duracion:  '30',
  sedes:     [],
  estado:    'Activo',
};

function parsearServicio(serv) {
  if (!serv) return FORM_INICIAL;
  return {
    nombre:    serv.nombre,
    categoria: serv.categoria,
    duracion:  serv.duracion.replace(' min', ''),
    sedes:     [...serv.sedes],
    estado:    serv.estado,
  };
}

function validar(form) {
  const errores = {};
  if (!form.nombre.trim())     errores.nombre    = 'Ingresá el nombre del servicio';
  if (!form.categoria)         errores.categoria = 'Seleccioná una categoría';
  if (form.sedes.length === 0) errores.sedes     = 'Seleccioná al menos una sede';
  return errores;
}

export default function AgregarServicioModal({
  open,
  onClose,
  onConfirm,
  servicioAEditar = null,
  sedes = [],
}) {
  const [form,    setForm]    = useState(FORM_INICIAL);
  const [errores, setErrores] = useState({});

  const modoEditar = servicioAEditar !== null;

  useEffect(() => {
    if (open) {
      setForm(parsearServicio(servicioAEditar));
      setErrores({});
    }
  }, [open, servicioAEditar]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errores[name]) setErrores((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSede = (sede) => {
    setForm((prev) => ({
      ...prev,
      sedes: prev.sedes.includes(sede)
        ? prev.sedes.filter((s) => s !== sede)
        : [...prev.sedes, sede],
    }));
    if (errores.sedes) setErrores((prev) => ({ ...prev, sedes: undefined }));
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
      duracion: `${form.duracion} min`,
    });
    resetear();
    onClose();
  };

  const handleClose = () => { resetear(); onClose(); };

  const inputClass = (campo) =>
    `agregar-serv__input${errores[campo] ? ' agregar-serv__input--error' : ''}`;

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title={modoEditar ? 'Editar servicio' : 'Agregar servicio'}
      width={480}
      footer={
        <>
          <Button variant="secondary" onClick={handleClose}>Cancelar</Button>
          <Button variant="primary" onClick={handleGuardar}>
            {modoEditar ? 'Guardar cambios' : 'Guardar servicio'}
          </Button>
        </>
      }
    >
      <div className="agregar-serv__form">
        <p className="agregar-serv__subtitle sm-caption sm-muted">
          {modoEditar
            ? 'Modificá los datos del servicio.'
            : 'Ingresá los datos del nuevo servicio que ofrecés.'}
        </p>

        <div className="agregar-serv__group">
          <label className="agregar-serv__label">Nombre del servicio</label>
          <input
            type="text"
            name="nombre"
            className={inputClass('nombre')}
            value={form.nombre}
            onChange={handleChange}
            placeholder="Ej: Consulta dermatológica"
          />
          {errores.nombre && <span className="agregar-serv__error">{errores.nombre}</span>}
        </div>

        <div className="agregar-serv__row">
          <div className="agregar-serv__group">
            <label className="agregar-serv__label">Categoría</label>
            <select name="categoria" className={inputClass('categoria')} value={form.categoria} onChange={handleChange}>
              <option value="" disabled>Seleccioná una categoría</option>
              {CATEGORIAS.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            {errores.categoria && <span className="agregar-serv__error">{errores.categoria}</span>}
          </div>
          <div className="agregar-serv__group">
            <label className="agregar-serv__label">Duración estimada</label>
            <div className="agregar-serv__duracion-row">
              <select name="duracion" className="agregar-serv__input" value={form.duracion} onChange={handleChange}>
                {DURACIONES.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
              <span className="agregar-serv__duracion-label">min</span>
            </div>
          </div>
        </div>

        <div className="agregar-serv__group">
          <label className="agregar-serv__label">Sedes de atención</label>
          <div className={`agregar-serv__checks${errores.sedes ? ' agregar-serv__checks--error' : ''}`}>
            {sedes.map((sede) => (
              <label key={sede} className="agregar-serv__check-item">
                <input
                  type="checkbox"
                  className="agregar-serv__checkbox"
                  checked={form.sedes.includes(sede)}
                  onChange={() => handleSede(sede)}
                />
                {sede}
              </label>
            ))}
          </div>
          {errores.sedes && <span className="agregar-serv__error">{errores.sedes}</span>}
        </div>

        {modoEditar && (
          <div className="agregar-serv__group">
            <label className="agregar-serv__label">Estado</label>
            <select name="estado" className="agregar-serv__input" value={form.estado} onChange={handleChange}>
              {ESTADOS.map((e) => <option key={e} value={e}>{e}</option>)}
            </select>
          </div>
        )}

      </div>
    </Modal>
  );
}