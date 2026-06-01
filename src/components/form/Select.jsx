import { useId } from 'react';
import Icon from '../icon/Icon';
import './form.css';

export default function Select({
  label,
  options = [],
  placeholder,
  error,
  id,
  className = '',
  ...selectProps
}) {
  const autoId = useId();
  const selectId = id || autoId;
  return (
    <div className={`sm-field ${className}`.trim()}>
      {label && <label className="sm-field__label" htmlFor={selectId}>{label}</label>}
      <div className="sm-field__control">
        <select id={selectId} className="sm-select" {...selectProps}>
          {placeholder && <option value="" disabled>{placeholder}</option>}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
        <span className="sm-field__chevron"><Icon name="chevronDown" size={16} /></span>
      </div>
      {error && <span className="sm-field__error">{error}</span>}
    </div>
  );
}
