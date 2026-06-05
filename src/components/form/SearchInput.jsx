import Icon from '../icon/Icon';

export default function SearchInput({
  value,
  onChange,
  placeholder = 'Buscar...',
  className = '',
  ...rest
}) {
  return (
    <div className={`sm-search ${className}`.trim()}>
      <Icon name="search" size={18} />
      <input
        type="search"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        {...rest}
      />
    </div>
  );
}
