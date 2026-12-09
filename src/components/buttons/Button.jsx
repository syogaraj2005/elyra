import { Link } from 'react-router-dom';
import './Button.css';

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  type = 'button',
  className = '',
  icon: Icon,
  ...rest
}) {
  const classes = `btn btn--${variant} btn--${size} ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        <span>{children}</span>
        {Icon && <Icon size={17} aria-hidden="true" />}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...rest}>
      <span>{children}</span>
      {Icon && <Icon size={17} aria-hidden="true" />}
    </button>
  );
}
