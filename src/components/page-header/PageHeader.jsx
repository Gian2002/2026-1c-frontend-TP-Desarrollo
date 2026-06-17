import './PageHeader.css';

export default function PageHeader({ title, subtitle, actions, children }) {
  return (
    <header className="sm-page-header">
      <div className="sm-page-header__text">
        <h1 className="sm-page-title">{title}</h1>
        {subtitle && <p className="sm-page-sub">{subtitle}</p>}
        {children}
      </div>
      {actions && <div className="sm-page-header__actions">{actions}</div>}
    </header>
  );
}
