import { useEffect, useMemo, useState } from 'react';

import Modal from '../modal/Modal';
import Select from '../../form/Select';
import Button from '../../button/Button';
import Pill from '../../pill/Pill';

import useObrasSociales from '../../../hooks/useObrasSociales';
import { mensajeDeError } from '../../../api/client';

import './CambiarCoberturaModal.css';

export default function CambiarCoberturaModal({
  open,
  onClose,
  coberturaActual,
  onConfirm,
}) {
  const {
    obrasSocialesOptions,
    getPlanesByObraSocialId,
  } = useObrasSociales();

  const [obraSocialId, setObraSocialId] = useState('');
  const [planId, setPlanId] = useState('');
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;

    setError('');

    // Preseleccionamos la obra social y el plan actuales (matcheando por nombre).
    const obraSocialActual = obrasSocialesOptions.find(
      (obraSocial) => obraSocial.label === coberturaActual?.obraSocial
    );
    const osId = obraSocialActual?.value || '';
    setObraSocialId(osId);

    const planActual = getPlanesByObraSocialId(osId).find(
      (plan) => plan.label === coberturaActual?.plan
    );
    setPlanId(planActual?.value || '');
  }, [open, coberturaActual, obrasSocialesOptions, getPlanesByObraSocialId]);

  const planesOptions = useMemo(
    () => getPlanesByObraSocialId(obraSocialId),
    [obraSocialId, getPlanesByObraSocialId]
  );

  const puedeGuardar = obraSocialId && planId && !guardando;

  const handleObraSocialChange = (e) => {
    setObraSocialId(e.target.value);
    setPlanId('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!obraSocialId || !planId) return;

    setGuardando(true);
    setError('');

    // El modal cierra solo si el backend confirma; si falla, muestra el error inline.
    Promise.resolve(onConfirm({ obraSocialId, planId }))
      .then(() => {
        setGuardando(false);
        onClose();
      })
      .catch((err) => {
        setGuardando(false);
        setError(mensajeDeError(err, 'No pudimos actualizar tu cobertura.'));
      });
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Modificar cobertura"
      width={520}
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={guardando}>
            Cancelar
          </Button>

          <Button
            variant="primary"
            onClick={handleSubmit}
            disabled={!puedeGuardar}
          >
            {guardando ? 'Guardando...' : 'Guardar cambios'}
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
            value={planId}
            onChange={(e) => setPlanId(e.target.value)}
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

        {error && <p className="cambiar-cobertura__error">{error}</p>}
      </form>
    </Modal>
  );
}
