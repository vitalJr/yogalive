import SectionHeading from '../SectionHeading/SectionHeading';

const testimonials = [
  {
    name: 'Mariana S.',
    quote:
      'A experiência foi transformadora. Senti confiança desde a primeira aula e agora já tenho uma rotina de yoga consistente.',
  },
  {
    name: 'Carlos M.',
    quote:
      'As aulas online são claras, bem estruturadas e me ajudaram a reduzir o estresse diário.',
  },
];

export default function Testimonials() {
  return (
    <section className="section" style={{ background: '#f8fafc' }}>
      <div className="container">
        <SectionHeading
          title="Depoimentos de quem já pratica"
          subtitle="Comentários reais de alunos que sentiram a diferença no corpo e na mente."
        />
        <div
          className="grid"
          style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}
        >
          {testimonials.map((item) => (
            <article key={item.name} className="card">
              <p style={{ marginTop: 0, color: '#1f2937' }}>
                &ldquo;{item.quote}&rdquo;
              </p>
              <p style={{ margin: '1rem 0 0', fontWeight: 700 }}>{item.name}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
