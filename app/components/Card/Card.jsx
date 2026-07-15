export default function Card({
  title,
  description,
  detail,
  variant = 'default',
  children,
}) {
  const className = `card ${variant === 'highlight' ? 'card--highlight' : ''}`;

  return (
    <article className={className}>
      <h3>{title}</h3>
      <p>{description}</p>
      {detail ? <p>{detail}</p> : null}
      {children}
    </article>
  );
}
