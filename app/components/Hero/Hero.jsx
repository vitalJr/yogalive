import CTAButton from '../CTAButton/CTAButton';

export default function Hero() {
  return (
    <section className="section" style={{ background: '#ffffff' }}>
      <div className="container" style={{ display: 'grid', gap: '2rem' }}>
        <div style={{ maxWidth: '620px' }}>
          <p style={{ margin: 0, fontWeight: 700, color: '#2563eb' }}>
            Yoga profissional para corpo e mente
          </p>
          <h1
            style={{
              fontSize: 'clamp(2.5rem, 4vw, 4rem)',
              margin: '1rem 0 1rem',
            }}
          >
            Aulas de yoga presenciais e online com orientação especializada
          </h1>
          <p
            style={{
              margin: 0,
              color: '#4b5563',
              fontSize: '1.05rem',
              lineHeight: 1.75,
            }}
          >
            Pratique com segurança, aumente sua flexibilidade e reduza o
            estresse com sequências planejadas para todos os níveis.
          </p>
          <div
            style={{
              display: 'flex',
              gap: '1rem',
              flexWrap: 'wrap',
              marginTop: '2rem',
            }}
          >
            <CTAButton href="#contact">Agendar aula</CTAButton>
            <CTAButton variant="secondary" href="#services">
              Ver pacotes
            </CTAButton>
          </div>
        </div>
        <div>
          <div
            style={{
              background: '#e0f2fe',
              borderRadius: '1.5rem',
              padding: '2rem',
              minHeight: '320px',
            }}
          >
            <p style={{ fontWeight: 700, margin: 0, color: '#0c4a6e' }}>
              Primeira aula com desconto
            </p>
            <p style={{ margin: '1rem 0 0', color: '#1f2937' }}>
              Conheça nossa metodologia, agende online ou presencial e descubra
              o seu ritmo.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
