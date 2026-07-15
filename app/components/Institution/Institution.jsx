import SectionHeading from '../SectionHeading/SectionHeading';

export default function Institution() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          title="Uma jornada de yoga segura, completa e acolhedora"
          subtitle="Aulas guiadas por profissionais certificados, com foco em alinhamento, respiração e evolução progressiva."
        />
        <div
          className="grid"
          style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}
        >
          <div>
            <p style={{ color: '#4b5563', lineHeight: 1.8 }}>
              Nossas aulas combinam tradição e praticidade para quem busca mais
              qualidade de vida. Seja para iniciantes ou praticantes
              experientes, oferecemos orientação personalizada e ambiente
              acolhedor.
            </p>
          </div>
          <div>
            <ul
              style={{
                paddingLeft: '1.25rem',
                color: '#4b5563',
                lineHeight: 1.8,
              }}
            >
              <li>Modalidades presenciais e online.</li>
              <li>Turmas pequenas e atenção individual.</li>
              <li>Professores certificados e acolhimento humano.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
