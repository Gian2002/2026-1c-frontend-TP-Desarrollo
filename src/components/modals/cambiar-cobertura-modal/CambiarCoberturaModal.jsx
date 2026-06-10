import { useEffect, useMemo, useState } from 'react';

import Modal from '../modal/Modal';
import Select from '../../form/Select';
import Button from '../../button/Button';
import Pill from '../../pill/Pill';

import useObrasSociales from '../../../hooks/useObrasSociales';

import './CambiarCoberturaModal.css';

export default function CambiarCoberturaModal({
  open,
  onClose,
  coberturaActual,
  onConfirm,
}) {
  const {
    obrasSocialesOptions,
    getObraSocialById,
    getPlanesByObraSocialId,
  } = useObrasSociales();

  const [obraSocialId, setObraSocialId] = useState('');
  const [plan, setPlan] = useState('');

  useEffect(() => {
    if (!open) return;

    const obraSocialActual = obrasSocialesOptions.find(
      (obraSocial) => obraSocial.label === coberturaActual?.obraSocial
    );

    setObraSocialId(obraSocialActual?.value || '');
    setPlan(coberturaActual?.plan || '');
  }, [open, coberturaActual, obrasSocialesOptions]);

  const planesOptions = useMemo(
    () => getPlanesByObraSocialId(obraSocialId),
    [obraSocialId, getPlanesByObraSocialId]
  );

  const obraSocialSeleccionada = getObraSocialById(obraSocialId);

  const puedeGuardar = obraSocialId && plan;

  const handleObraSocialChange = (e) => {
    setObraSocialId(e.target.value);
    setPlan('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!puedeGuardar || !obraSocialSeleccionada) return;

    onConfirm({
      obraSocial: obraSocialSeleccionada.nombre,
      plan,
    });

    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Modificar cobertura"
      width={520}
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancelar
          </Button>

          <Button
            variant="primary"
            onClick={handleSubmit}
            disabled={!puedeGuardar}
          >
            Guardar cambios
          </Button>
        </>
      }
    >
      <form className="cambiar-cobertura" onSubmit={handleSubmit}>
        {coberturaActual && (
          <div className="cambiar-cobertura__actual">
            <span>Cobertura actual</span>

            <strong>
              {coberturaActual.obraSocial} · Plan {coberturaActual.plan}
            </strong>

            <Pill variant="success">{coberturaActual.estado}</Pill>
          </div>
        )}

        <div className="cambiar-cobertura__fields">
          <Select
            label="Obra social"
            value={obraSocialId}
            onChange={handleObraSocialChange}
            options={obrasSocialesOptions}
            placeholder="Seleccioná una obra social"
          />

          <Select
            label="Plan"
            value={plan}
            onChange={(e) => setPlan(e.target.value)}
            options={planesOptions}
            placeholder={
              obraSocialId
                ? 'Seleccioná un plan'
                : 'Primero seleccioná una obra social'
            }
            disabled={!obraSocialId}
          />
        </div>

        <p className="cambiar-cobertura__note">
          Esta modificación actualizará la cobertura asociada a tu perfil. Asegurate de ingresar datos correctos para evitar inconvenientes con tus turnos y atenciones médicas.  
        </p>
      </form>
    </Modal>
  );
}