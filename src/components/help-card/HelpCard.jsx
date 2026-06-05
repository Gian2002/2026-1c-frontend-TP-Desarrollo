import Icon from '../icon/Icon';

export default function HelpCard({
  title = '¿Necesitás ayuda?',
  description = 'Nuestro equipo de soporte está disponible 24/7.',
  ctaLabel = 'Contactar Soporte',
  onContact,
}) {
  return (
    <div className="sm-help">
      <div className="hi"><Icon name="headphones" size={26} /></div>
      <b>{title}</b>
      <p>{description}</p>
      <button type="button" onClick={onContact}>{ctaLabel}</button>
    </div>
  );
}
