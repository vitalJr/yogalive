export default function Footer() {
  return (
    <footer
      className="section section--compact"
      style={{ background: '#111827', color: '#f8fafc' }}
    >
      <div
        className="container"
        style={{
          display: 'grid',
          gap: '1.5rem',
          gridTemplateColumns: '1.5fr 1fr',
        }}
      >
        <div>
          <p style={{ margin: 0, fontWeight: 700 }}>Yogalife</p>
          <p
            style={{
              margin: '0.75rem 0 0',
              maxWidth: '28rem',
              color: '#d1d5db',
            }}
          >
            Aulas de yoga presenciais e online em São Paulo, com foco em
            bem-estar, técnica e acompanhamento profissional.
          </p>
        </div>
        <div>
          <p style={{ margin: 0, fontWeight: 700 }}>Contato</p>
          <p style={{ margin: '0.75rem 0 0', color: '#d1d5db' }}>
            (11) 99999-9999
          </p>
          <p style={{ margin: '0.5rem 0 0', color: '#d1d5db' }}>
            contato@yogalife.com.br
          </p>
          <p style={{ margin: '0.5rem 0 0', color: '#d1d5db' }}>
            Vila Madalena, São Paulo / Aulas online
          </p>
        </div>
      </div>
    </footer>
  );
}
