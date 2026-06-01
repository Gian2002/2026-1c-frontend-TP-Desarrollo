import PageHeader from '../components/page-header/PageHeader';
import Card from '../components/card/Card';

export default function Placeholder({ title, subtitle, note }) {
  return (
    <div>
      <PageHeader title={title} subtitle={subtitle} />
      <Card style={{ padding: 32, color: 'var(--sm-fg-3)' }}>
        {note || 'Pantalla pendiente — se arma en el próximo plan.'}
      </Card>
    </div>
  );
}
