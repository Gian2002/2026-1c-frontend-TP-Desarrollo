import { useId } from 'react';
import Icon from '../icon/Icon';
import './form.css';

export default function Input({
  label,
  iconLeft,
  error,
  id,
  className = '',
  ...inputProps
}) {
  const autoId = useId();
  const inputId = id || autoId;
  return (
    <div className={`sm-field ${className}`.trim()}>
      {label && <label className="sm-field__label" htmlFor={inputId}>{label}</label>}
      <div className="sm-field__control">
        {iconLeft && <span className="sm-field__icon"><Icon name={iconLeft} size={16} /></span>}
        <input
          id={inputId}
          className={`sm-input${iconLeft ? ' has-icon' : ''}`}
          {...inputProps}
        />
      </div>
      {error && <span className="sm-field__error">{error}</span>}
    </div>
  );
}
