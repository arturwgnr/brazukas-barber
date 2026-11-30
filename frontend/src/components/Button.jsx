import Icon from './Icon';

// variant: primary | ghost | light | dark | link
export default function Button({
  href,
  children,
  variant = 'primary',
  external = false,
  icon,
  className = '',
  ...rest
}) {
  const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  return (
    <a className={`btn btn--${variant} ${className}`} href={href} {...externalProps} {...rest}>
      <span className="btn__label">{children}</span>
      {icon && <Icon name={icon} size={18} className="btn__icon" />}
    </a>
  );
}
