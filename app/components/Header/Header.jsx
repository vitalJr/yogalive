import CTAButton from '../CTAButton/CTAButton';

export default function Header() {
  return (
    <header className="section">
      <div
        className="container"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div>
          <p style={{ fontWeight: 700, fontSize: '1.125rem', margin: 0 }}>
            Yogalife
          </p>
          <p style={{ margin: 0, color: '#6b7280' }}>
            Yoga com confiança e propósito
          </p>
        </div>
        <CTAButton href="#contact">Agendar agora</CTAButton>
      </div>
    </header>
  );
}
