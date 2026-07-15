import SectionHeading from '../SectionHeading/SectionHeading';

const faqItems = [
  {
    question: 'Como faço para agendar minha primeira aula?',
    answer:
      'Entre em contato pelo WhatsApp ou pelo formulário na seção de contato. Nós retornamos rápido com horários disponíveis.',
  },
  {
    question: 'As aulas são adequadas para iniciantes?',
    answer:
      'Sim. Oferecemos aulas para todos os níveis, com atenção especial para iniciantes e adaptações para cada aluno.',
  },
  {
    question: 'Posso praticar online e presencialmente?',
    answer:
      'Sim. Temos opções flexíveis de aulas online e presenciais para atender sua rotina e preferência.',
  },
];

export default function FAQ() {
  return (
    <section className="section section--compact">
      <div className="container">
        <SectionHeading
          title="Dúvidas frequentes"
          subtitle="Respostas diretas para as perguntas que as pessoas fazem antes da primeira aula."
        />
        <div
          className="grid"
          style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}
        >
          {faqItems.map((item) => (
            <article key={item.question} className="card">
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
