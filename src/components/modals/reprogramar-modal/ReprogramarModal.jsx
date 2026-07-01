import { useEffect, useState } from 'react';

import Modal from '../modal/Modal';
import Button from '../../button/Button';
import { getTurnoPorId, buscarTurnosDisponibles } from '../../../api/turnos';
import { mensajeDeError } from '../../../api/client';
import { formatearFechaHora } from '../../../utils/formato';

import './ReprogramarModal.css';

// Como acá el médico, servicio y sede están fijos (son los del turno a reprogramar),
// dos slots son el mismo horario si apuntan al mismo instante. El backend puede
// devolverlos repetidos (con distinto formato de fecha), así que los colapsamos por
// instante para no listar el mismo horario dos veces.
function deduplicarPorInstante(resultados) {
  const vistos = new Set();
  return resultados.filter((slot) => {
    const instante = new Date(slot.fechaHora).getTime();
    const clave = Number.isNaN(instante) ? slot.fechaHora : instante;
    if (vistos.has(clave)) return false;
    vistos.add(clave);
    return true;
  });
}

// Trae los horarios disponibles reales del médico/servicio del turno y reprograma contra el backend.
// `onConfirmar(nuevaFechaHora)` debe devolver una promesa: si resuelve, cierra; si falla, muestra el error.
export default function ReprogramarModal({
  open,
  onClose,
  turno,
  variant = 'paciente',
  onConfirmar,
}) {
  const [slots, setSlots] = useState([]);
  const [cargandoSlots, setCargandoSlots] = useState(false);
  const [errorSlots, setErrorSlots] = useState(null);
  const [seleccion, setSeleccion] = useState('');
  const [confirmando, setConfirmando] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!open || !turno?.id) return undefined;

    let activo = true;
    setCargandoSlots(true);
    setErrorSlots(null);
    setError(null);
    setSeleccion('');
    setSlots([]);

    // Detalle del turno → ids reales (la lista trae especialidad/práctica/sede como nombres).
    getTurnoPorId(turno.id)
      .then((detalle) => {
        const params = {
          pacienteId: detalle.paciente?.id,
          medicoId: detalle.medico?.id,
          sedeId: detalle.sede?.id,
          pageSize: 50,
        };
        if (detalle.especialidad?.id) params.especialidadId = detalle.especialidad.id;
        else if (detalle.practica?.id) params.practicaId = detalle.practica.id;

        return buscarTurnosDisponibles(params);
      })
      .then((data) => {
        if (!activo) return;
        setSlots(deduplicarPorInstante(data?.resultados || []));
        setCargandoSlots(false);
      })
      .catch((e) => {
        if (!activo) return;
        setErrorSlots(mensajeDeError(e, 'No se pudieron cargar los horarios disponibles.'));
        setCargandoSlots(false);
      });

    return () => {
      activo = false;
    };
  }, [open, turno?.id]);

  const handleConfirmar = () => {
    if (!seleccion) return;
    setConfirmando(true);
    setError(null);
    Promise.resolve(onConfirmar(seleccion))
      .then(() => {
        setConfirmando(false);
        onClose();
      })
      .catch((e) => {
        setConfirmando(false);
        setError(mensajeDeError(e, 'No se pudo reprogramar el turno.'));
      });
  };

  const medicoNombre = turno?.medico?.nombre || 'el profesional';

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Reprogramar turno"
      width={520}
      footer={
        <>
          <Button variant="ghost" onClick={onClose} disabled={confirmando}>
            Cancelar
          </Button>
          <Button
            variant="primary"
            onClick={handleConfirmar}
            disabled={confirmando || !seleccion}
          >
            {confirmando ? 'Reprogramando...' : 'Confirmar nuevo turno'}
          </Button>
        </>
      }
    >
      <p className="reprogramar-modal__intro">
        {variant === 'medico'
          ? 'Elegí otro de tus horarios disponibles.'
          : `Elegí un nuevo horario disponible de ${medicoNombre}.`}
      </p>

      {cargandoSlots && (
        <p className="reprogramar-modal__msg">Cargando horarios disponibles...</p>
      )}

      {errorSlots && !cargandoSlots && (
        <p className="reprogramar-modal__error">{errorSlots}</p>
      )}

      {!cargandoSlots && !errorSlots && slots.length === 0 && (
        <p className="reprogramar-modal__msg">
          No hay horarios disponibles para reprogramar este turno.
        </p>
      )}

      {!cargandoSlots && !errorSlots && slots.length > 0 && (
        <div className="reprogramar-modal__options">
          {slots.map((slot) => (
            <label
              key={slot.fechaHora}
              className={`reprogramar-modal__option ${
                seleccion === slot.fechaHora ? 'is-selected' : ''
              }`}
            >
              <input
                type="radio"
                name="disponibilidad"
                value={slot.fechaHora}
                checked={seleccion === slot.fechaHora}
                onChange={() => setSeleccion(slot.fechaHora)}
              />
              <span>{formatearFechaHora(slot.fechaHora)}</span>
            </label>
          ))}
        </div>
      )}

      {error && <p className="reprogramar-modal__error">{error}</p>}
    </Modal>
  );
}
