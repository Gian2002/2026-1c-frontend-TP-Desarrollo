import Icon from '../icon/Icon';

export default function HelpCard({
  title = '¿Necesitás ayuda?',
  description = 'Nuestro equipo de soporte está disponible 24/7.',
  ctaLabel = 'Contactar Soporte',
  onContact,
  href = 'https://chat.whatsapp.com/Ee3GwBI0Q400hR0RnoDrnH',
}) {
  return (
    <div className="sm-help">
      <div className="hi"><Icon name="headphones" size={26} /></div>
      <b>{title}</b>
      <p>{description}</p>
      {onContact ? (
        <button type="button" onClick={onContact}>{ctaLabel}</button>
      ) : (
        <a
          className="sm-help-cta"
          href={href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {ctaLabel}
        </a>
      )}
    </div>
  );
}
