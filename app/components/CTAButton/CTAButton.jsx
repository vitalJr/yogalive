export default function CTAButton({
  variant = 'primary',
  children,
  href,
  onClick,
}) {
  const className = `btn btn--${variant}`;

  if (href) {
    return (
      <a className={className} href={href}>
        {children}
      </a>
    );
  }

  return (
    <button className={className} type="button" onClick={onClick}>
      {children}
    </button>
  );
}
