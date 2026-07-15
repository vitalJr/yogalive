import SectionHeading from '../SectionHeading/SectionHeading';
import CTAButton from '../CTAButton/CTAButton';

export default function Contact() {
  return (
    <section id="contact" className="section" style={{ background: '#ffffff' }}>
      <div className="container">
        <SectionHeading
          title="Fale conosco e agende sua aula"
          subtitle="Contato direto para esclarecer dúvidas, reservar seu horário e conhecer nossos pacotes."
        />
        <div className="grid" style={{ gridTemplateColumns: '1.5fr 1fr' }}>
          <div>
            <p style={{ color: '#4b5563', lineHeight: 1.8 }}>
              Estamos prontos para ajudar você a começar sua prática com
              segurança e confiança. Escolha a melhor forma de contato abaixo.
            </p>
            <div style={{ marginTop: '2rem', display: 'grid', gap: '1rem' }}>
              <div>
                <strong>WhatsApp:</strong>
                <p style={{ margin: '0.5rem 0 0' }}>
                  <a href="https://wa.me/5511999999999">(11) 99999-9999</a>
                </p>
              </div>
              <div>
                <strong>E-mail:</strong>
                <p style={{ margin: '0.5rem 0 0' }}>
                  <a href="mailto:contato@yogalife.com.br">
                    contato@yogalife.com.br
                  </a>
                </p>
              </div>
              <div>
                <strong>Localização:</strong>
                <p style={{ margin: '0.5rem 0 0' }}>
                  São Paulo - Vila Madalena / Aulas também online
                </p>
              </div>
            </div>
          </div>
          <div className="card" style={{ display: 'grid', gap: '1rem' }}>
            <label htmlFor="name">Seu nome</label>
            <input
              id="name"
              type="text"
              placeholder="Nome completo"
              style={{
                padding: '1rem',
                borderRadius: '0.75rem',
                border: '1px solid #d1d5db',
              }}
            />
            <label htmlFor="email">E-mail</label>
            <input
              id="email"
              type="email"
              placeholder="seu@email.com"
              style={{
                padding: '1rem',
                borderRadius: '0.75rem',
                border: '1px solid #d1d5db',
              }}
            />
            <label htmlFor="message">Mensagem</label>
            <textarea
              id="message"
              rows="4"
              placeholder="Como podemos ajudar?"
              style={{
                padding: '1rem',
                borderRadius: '0.75rem',
                border: '1px solid #d1d5db',
              }}
            />
            <CTAButton>Enviar mensagem</CTAButton>
          </div>
        </div>
      </div>
    </section>
  );
}
