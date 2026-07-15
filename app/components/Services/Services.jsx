import SectionHeading from '../SectionHeading/SectionHeading';
import Card from '../Card/Card';

const services = [
  {
    title: 'Aula Avulsa',
    description:
      'Aulas presenciais e online para quem deseja conhecer o método antes de aderir a um pacote.',
    detail: 'A partir de R$ 120 por aula',
  },
  {
    title: 'Pacote Mensal',
    description:
      'Plano com aulas semanais, suporte e acompanhamento de progresso.',
    detail: 'A partir de R$ 420 por mês',
  },
  {
    title: 'Intensivo de Fim de Semana',
    description:
      'Série de encontros para quem busca imersão, recuperação corporal e bem-estar rápido.',
    detail: 'A partir de R$ 280 por fim de semana',
  },
];

export default function Services() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          title="Serviços de yoga para todos os níveis"
          subtitle="Escolha a modalidade que combina com sua rotina, seja presencial ou online."
        />
        <div
          className="grid"
          style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}
        >
          {services.map((service) => (
            <Card
              key={service.title}
              title={service.title}
              description={service.description}
              detail={service.detail}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
