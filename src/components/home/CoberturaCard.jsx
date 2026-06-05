import Card from '../card/Card';
import Button from '../button/Button';
import Pill from '../pill/Pill';
import IconCircle from '../icon-circle/IconCircle';

import './CoberturaCard.css';

export default function CoberturaCard({ cobertura }) {
  return (
    <Card className="home-cov">
      <div className="home-sec-title">
        <IconCircle icon="shieldCheck" size={34} />
        Tu cobertura
      </div>

      <dl className="home-cov__list">
        <dt>Obra social:</dt>
        <dd>{cobertura.obraSocial}</dd>
        <dt>Plan:</dt>
        <dd>{cobertura.plan}</dd>
        <dt>Estado:</dt>
        <dd>
          <Pill variant="success">{cobertura.estado}</Pill>
        </dd>
        <dt>Última actualización:</dt>
        <dd>{cobertura.ultimaActualizacion}</dd>
      </dl>

      <Button variant="secondary" iconLeft="pencil" className="home-cov__edit">
        Editar cobertura
      </Button>
    </Card>
  );
}
