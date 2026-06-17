import Icon from '../icon/Icon';
import './form.css';

export default function Checkbox({ label, checked, onChange, disabled, name, className = '' }) {
  return (
    <label className={`sm-checkbox ${disabled ? 'is-disabled' : ''} ${className}`.trim()}>
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        name={name}
      />
      <span className="sm-checkbox__box">
        {checked && <Icon name="check" size={12} strokeWidth={3} />}
      </span>
      {label && <span>{label}</span>}
    </label>
  );
}
