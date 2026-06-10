import PageHeader from '../page-header/PageHeader';
import Card from '../card/Card';

export default function Placeholder({ title, subtitle, note, children }) {
  return (
    <div>
      <PageHeader title={title} subtitle={subtitle} />

      {children || (
        <Card style={{ padding: 32, color: 'var(--sm-fg-3)' }}>
          {note || 'Pantalla pendiente — se arma en el próximo plan.'}
        </Card>
      )}
    </div>
  );
}
