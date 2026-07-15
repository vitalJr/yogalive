export default function SectionHeading({ title, subtitle }) {
  return (
    <div className="section-heading">
      <div>
        <p className="section-heading__eyebrow">Yogalife</p>
        <h2 className="section-heading__title">{title}</h2>
      </div>
      {subtitle ? (
        <p className="section-heading__subtitle">{subtitle}</p>
      ) : null}
    </div>
  );
}
