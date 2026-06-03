import InfoCard from '../info-card/infoCard';

export default function LandingFeatureSection({
  id,
  overline,
  title,
  description,
  items,
  socialLine,
  className = '',
}) {
  return (
    <section id={id} className={`landing-section ${className}`.trim()}>
      <div className="landing-section-head">
        <span className="sm-overline">{overline}</span>
        <h2>{title}</h2>
        <p>{description}</p>

        {socialLine && (
          <p className="landing-social-line">
            {socialLine}
          </p>
        )}
      </div>

      <div className="landing-feature-grid">
        {items.map((item) => (
          <InfoCard
            key={item.title}
            className="landing-feature-card"
            icon={item.icon}
            title={item.title}
            text={item.text}
          />
        ))}
      </div>
    </section>
  );
}