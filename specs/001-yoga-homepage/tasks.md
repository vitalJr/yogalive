---
description: 'Task list for implementing the professional yoga home page'
---

# Tasks: Página Home Profissional de Yoga

**Input**: Planejamento e especificação em `/specs/001-yoga-homepage/spec.md` e `/specs/001-yoga-homepage/plan.md`

## Phase 1: Setup do Projeto e Estrutura Inicial

- [ ] T001 [P] Criar projeto Next.js na raiz do repositório com TypeScript e configuração inicial de CSS.
- [ ] T002 [P] Configurar `tsconfig.json`, `next.config.js` e dependências mínimas: `next`, `react`, `react-dom`, `typescript`, `eslint`, `prettier`.
- [ ] T003 [P] Criar pasta `app/` para o Next.js App Router e `public/images/` para assets.
- [ ] T004 Criar `app/layout.tsx`, `app/page.ts`, `app/globals.css` e `lib/seo.ts` seguindo a arquitetura do plano.
- [ ] T005 Criar estrutura de componentes em `app/components/` com pastas vazias para cada bloco principal.

## Phase 2: Base da Página e Layout Semântico

- [ ] T006 Implementar `Header/Header.jsx` com navegação, logo e CTA principal.
- [ ] T007 Implementar `Footer/Footer.jsx` com informações de contato, localização e links relevantes.
- [ ] T008 Implementar `SectionHeading/SectionHeading.jsx` para títulos e subtítulos de seção reutilizáveis.
- [ ] T009 Implementar `CTAButton/CTAButton.jsx` para botões consistentes em toda a página.
- [ ] T010 Implementar `Card/Card.jsx` para apresentar serviços, produtos e diferenciais de forma consistente.
- [ ] T011 Atualizar `app/layout.tsx` para incluir `lang="pt-BR"`, metadados básicos e importação de `globals.css`.

## Phase 3: Implementação das Seções da Home

- [ ] T012 Implementar `Hero/Hero.jsx` com proposta clara, prova de valor e CTA principal visível.
- [ ] T013 Implementar `Institution/Institution.jsx` explicando o propósito das aulas de yoga e o método.
- [ ] T014 Implementar `Differentials/Differentials.jsx` com pelo menos 3 diferenciais que transmitam confiança e profissionalismo.
- [ ] T015 Implementar `Services/Services.jsx` com descrição de modalidades, pacotes e formatos (online/presencial).
- [ ] T016 Implementar `FeaturedProducts/FeaturedProducts.jsx` com destaque para pacotes e produtos de valor.
- [ ] T017 Implementar `Testimonials/Testimonials.jsx` com depoimentos ou evidências de confiança.
- [ ] T018 Implementar `FAQ/FAQ.jsx` com perguntas frequentes e respostas objetivas.
- [ ] T019 Implementar `Contact/Contact.jsx` com telefone, WhatsApp, endereço, horário e CTA para agendamento.
- [ ] T020 Atualizar `app/page.ts` para compor todas as seções em ordem lógica.

## Phase 4: Conteúdo e Integração Visual

- [ ] T021 Preencher cada seção com conteúdo comercial realista, evitando textos vazios e genéricos.
- [ ] T022 Garantir CTAs principais e secundários em locais estratégicos (`Hero`, `Contact`, `Header`).
- [ ] T023 Integrar componentes reutilizáveis (`SectionHeading`, `CTAButton`, `Card`) em seções de serviços, produtos e diferenciais.
- [ ] T024 Definir imagens e ícones em `public/images/`, usando formatos otimizados como WebP ou SVG.

## Phase 5: Estilos e Responsividade

- [ ] T025 Implementar layout mobile-first em `app/globals.css` e estilos de componente localizados.
- [ ] T026 Garantir que todas as seções sejam legíveis e acionáveis em telas pequenas.
- [ ] T027 Aplicar grades responsivas com CSS Grid/Flexbox para `Services`, `FeaturedProducts`, `Testimonials` e `FAQ`.
- [ ] T028 Ajustar `Header` para menu mobile e navegação acessível.

## Phase 6: SEO e Semântica HTML

- [ ] T029 Usar tags semânticas `header`, `main`, `section`, `article`, `address`, `footer` em todos os componentes.
- [ ] T030 Implementar `metadata` local em `app/page.ts` e `lib/seo.ts` para título, descrição e SEO local.
- [ ] T031 Incluir textos de localização e serviços na página para fortalecer SEO local.

## Phase 7: Acessibilidade e Qualidade de Interface

- [ ] T032 Garantir `alt` em todas as imagens e ícones importantes.
- [ ] T033 Garantir foco visível em botões e links interativos.
- [ ] T034 Validar contraste de cores e legibilidade na primeira dobra e nas principais seções.
- [ ] T035 Implementar labels e roles em formulário e elementos interativos.

## Phase 8: Performance e Otimização

- [ ] T036 Otimizar imagens para a web usando dimensões e compressão adequadas.
- [ ] T037 Evitar scripts ou dependências externas pesadas no carregamento inicial.
- [ ] T038 Garantir que a página seja renderizada estaticamente e carregue rapidamente.
- [ ] T039 Validar a página usando ferramentas de performance (Lighthouse ou equivalente).

## Phase 9: Fluxos Principais e Validação

- [ ] T040 Validar que o usuário entende a proposta em menos de 5 segundos no primeiro acesso.
- [ ] T041 Validar a descoberta de contato/WhatsApp/agenda em menos de 30 segundos.
- [ ] T042 Validar que o usuário encontra serviços, pacotes e diferenciais sem fricção.
- [ ] T043 Validar a experiência em mobile e desktop.

## Phase 10: Revisão Final de Qualidade

- [ ] T044 Revisar código e limpar estilos duplicados ou regras não utilizadas.
- [ ] T045 Verificar consistência visual e alinhamento de componentes.
- [ ] T046 Confirmar que a arquitetura permite expansão futura para CMS e dados dinâmicos.
- [ ] T047 Atualizar documentação da feature em `specs/001-yoga-homepage/` com notas de implementação.
