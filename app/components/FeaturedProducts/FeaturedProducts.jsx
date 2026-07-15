import SectionHeading from '../SectionHeading/SectionHeading';
import Card from '../Card/Card';

const products = [
  {
    title: 'Pacote 4 Aulas',
    description:
      'Aprenda a prática com acompanhamento completo em um ciclo de quatro aulas.',
    detail: 'R$ 380 - ideal para iniciantes',
  },
  {
    title: 'Aula Experimental',
    description:
      'Experimente nossa metodologia e descubra a aula ideal para você.',
    detail: 'R$ 90 com desconto especial',
  },
  {
    title: 'Workshop de Respiração',
    description:
      'Sessão prática para melhorar relaxamento e controle emocional.',
    detail: 'R$ 160 por encontro',
  },
];

export default function FeaturedProducts() {
  return (
    <section
      className="section section--compact"
      style={{ background: '#ffffff' }}
    >
      <div className="container">
        <SectionHeading
          title="Pacotes e experiências em destaque"
          subtitle="Escolha a opção que melhor combina com sua rotina e objetivos pessoais."
        />
        <div
          className="grid"
          style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}
        >
          {products.map((product) => (
            <Card
              key={product.title}
              title={product.title}
              description={product.description}
              detail={product.detail}
              variant="highlight"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
