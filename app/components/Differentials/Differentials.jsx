import SectionHeading from '../SectionHeading/SectionHeading';
import Card from '../Card/Card';

export default function Differentials() {
  return (
    <section
      className="section section--compact"
      style={{ background: '#f8fafc' }}
    >
      <div className="container">
        <SectionHeading
          title="Diferenciais que comprovam nossa confiança"
          subtitle="Tudo pensado para você se sentir seguro, respeitado e bem atendido desde a primeira aula."
        />
        <div
          className="grid"
          style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}
        >
          <Card
            title="Professores certificados"
            description="Equipe formada por instrutores experientes com formação reconhecida e atualizada."
          />
          <Card
            title="Aulas personalizadas"
            description="Sequências adaptadas ao seu nível, objetivos e necessidades físicas."
          />
          <Card
            title="Ambiente acolhedor"
            description="Espaço tranquilo e online com suporte para que você se sinta confortável desde o primeiro contato."
          />
        </div>
      </div>
    </section>
  );
}
