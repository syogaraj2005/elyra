import './FeatureCard.css';

export function FeatureCard({ icon: Icon, tag, title, description, footer }) {
  return (
    <article className="feature-card">
      <div className="feature-card__top">
        {Icon && (
          <div className="feature-card__icon" aria-hidden="true">
            <Icon size={22} strokeWidth={1.75} />
          </div>
        )}
        {tag && <span className="feature-card__tag">{tag}</span>}
      </div>
      <h3 className="feature-card__title">{title}</h3>
      <p className="feature-card__description">{description}</p>
      {footer && <div className="feature-card__footer">{footer}</div>}
    </article>
  );
}
