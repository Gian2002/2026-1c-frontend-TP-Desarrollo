import Card from '../card/Card';
import SearchInput from '../form/SearchInput';
import Select from '../form/Select';
import Input from '../form/Input';

import './barraFiltroTurnos.css';

export default function BarraFiltrosTurnos({
  esMedico = false,
  filtros,
  onChangeFiltro,
  estadoOptions = [],
  sedeOptions = [],
  especialidadOptions = [],
}) {
  return (
    <Card className="turnos-filters-card">
      <div className="turnos-filters">
        <SearchInput
          value={filtros.busqueda}
          onChange={(e) => onChangeFiltro('busqueda', e.target.value)}
          placeholder={
            esMedico
              ? 'Buscar paciente, DNI, práctica...'
              : 'Buscar médico, práctica, sede...'
          }
          className="turnos-filters__search"
        />

        <Select
          value={filtros.estado}
          onChange={(e) => onChangeFiltro('estado', e.target.value)}
          options={estadoOptions}
          aria-label="Filtrar por estado"
        />

        <Select
          value={filtros.sede}
          onChange={(e) => onChangeFiltro('sede', e.target.value)}
          options={sedeOptions}
          aria-label="Filtrar por sede"
        />

        <Select
          value={filtros.especialidad}
          onChange={(e) => onChangeFiltro('especialidad', e.target.value)}
          options={especialidadOptions}
          aria-label="Filtrar por especialidad"
        />

        <Input
          type="date"
          value={filtros.fecha}
          onChange={(e) => onChangeFiltro('fecha', e.target.value)}
          aria-label="Filtrar por fecha"
          className="turnos-filters__date"
        />
      </div>
    </Card>
  );
}