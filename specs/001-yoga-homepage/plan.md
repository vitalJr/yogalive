# Implementation Plan: Página Home Profissional de Yoga

**Branch**: `001-yoga-homepage` | **Date**: 2026-07-13 | **Spec**: ../spec.md

**Input**: Feature specification from `/specs/001-yoga-homepage/spec.md`

## Summary

Construir uma home page comercial e profissional de aulas de yoga usando Next.js, TypeScript e CSS puro. A implementação deve priorizar qualidade visual, performance, SEO, acessibilidade e organização de código para evolução futura. A página será estática inicialmente, mas a arquitetura deve permitir fácil crescimento para CMS, painel administrativo e conteúdo dinâmico.

## Technical Context

**Language/Version**: React.js / Next.js (última versão estável disponível em 2026) com TypeScript 5.x e CSS moderno.

**Primary Dependencies**: `next`, `react`, `react-dom`, `typescript`, `eslint`, `prettier`.

**Storage**: N/A para a home estática; arquitetura preparada para evoluir com CMS ou API.

**Testing**: N/A no plano atual (não solicitado), mas a estrutura deve permitir testes de unidade e integração futuramente.

**Target Platform**: Navegadores desktop e mobile modernos, com foco em mobile-first e compatibilidade progressiva.

**Project Type**: Frontend web site / landing page.

**Performance Goals**: página inicial com carregamento rápido, primeira dobra renderizada em <1s em mobile, pontuação alta em Lighthouse para performance, SEO e acessibilidade.

**Constraints**: conteúdo estático inicial; imagens otimizadas; sem uso de bibliotecas UI pesadas; arquitetura modular.

**Scale/Scope**: página única de home com potencial para evolução em site completo e integração futura.

## Constitution Check

- Deve atender a princípios de credibilidade, confiança, mobile-first, clareza, performance, SEO local, acessibilidade e código limpo.
- Deve evitar hacks, placeholders e complexidade desnecessária.
- Deve ser planejado para manutenção e expansão.

## Project Structure

### Documentation (this feature)

```text
specs/001-yoga-homepage/
├── plan.md              # Esta implementação
├── spec.md              # Especificação da home page
```

### Fonte proposta

```text
app/                      # Next.js app router ou pasta principal do aplicativo
├── layout.tsx            # Estrutura base e metadados globais
├── page.ts              # Página principal da home
├── globals.css           # Estilos globais e variáveis CSS
├── components/           # Componentes reutilizáveis
│   ├── Header/           # Header + navegação
│   │   └── Header.jsx
│   ├── Hero/             # Hero section
│   │   └── Hero.jsx
│   ├── Institution/      # Seção institucional
│   │   └── Institution.jsx
│   ├── Differentials/    # seção de diferenciais
│   │   └── Differentials.jsx
│   ├── Services/         # seção de serviços
│   │   └── Services.jsx
│   ├── FeaturedProducts/ # seção de produtos em destaque
│   │   └── FeaturedProducts.jsx
│   ├── Testimonials/     # seção de depoimentos
│   │   └── Testimonials.jsx
│   ├── FAQ/              # seção de perguntas frequentes
│   │   └── FAQ.jsx
│   ├── Contact/          # seção de contato
│   │   └── Contact.jsx
│   ├── Footer/           # rodapé
│   │   └── Footer.jsx
│   ├── SectionHeading/   # título de seção reutilizável
│   │   └── SectionHeading.jsx
│   ├── CTAButton/        # botão de call-to-action reutilizável
│   │   └── CTAButton.jsx
│   └── Card/             # card genérico para serviços e produtos
│       └── Card.jsx
├── lib/                  # utilitários e helpers
│   └── seo.ts            # metadados SEO e configuração local
└── public/               # assets estáticos e imagens otimizadas
    └── images/
```

```

**Structure Decision**: Aplicação frontend Next.js com arquitetura de componentes em `app/components`, cada componente em sua própria pasta, usando `.jsx` para componentes e `.ts` para páginas/arquivos de configuração. Esta estrutura permite isolamento, reutilização e fácil expansão para conteúdo dinâmico.

## Technical Architecture

### 1. Componentização por responsabilidade
- `Header`: navegação principal, logotipo, CTAs rápidos e menu mobile.
- `Hero`: mensagem inicial forte, prova de valor, CTA principal e breve evidência de confiança.
- `Institution`: texto sobre a escola, missão, método e formato das aulas.
- `Differentials`: itens de confiança e diferenciais reais, como credenciais, número de alunos e cuidado personalizado.
- `Services`: apresentação dos formatos de aula, pacotes e valores.
- `FeaturedProducts`: destaque de pacotes ou serviços complementares.
- `Testimonials`: depoimentos reais ou indicações de clientes satisfeitos.
- `FAQ`: dúvidas frequentes com respostas objetivas.
- `Contact`: informações de contato, endereço, horário e CTA de agendamento.
- `Footer`: informações legais, links de navegação e SEO local.
- `SectionHeading`: padroniza títulos e subtítulos de seção.
- `CTAButton`: padrão visual consistente para ações.
- `Card`: estrutura reutilizável para apresentar serviços e produtos.

### 2. Estrutura escalável
- `app/page.ts`: importa e compõe todas as seções da home.
- `app/layout.tsx`: define HTML semântico, idioma e metadados base.
- `components/*`: cada componente isolado em pasta própria com `.jsx` e CSS localizado.
- `lib/seo.ts`: centraliza configuração de metadados e SEO local.
- `public/images`: armazena imagens otimizadas, com versões WebP quando possível.
- `app/globals.css`: define variáveis de design, tipografia global, reset e utilitários.
- `components/*/styles.css` ou `components/*/module.css`: estilos locais, se necessário.

### 3. Organização dos estilos
- `app/globals.css`: reset, tipografia, cores, espaçamentos, utilitários.
- Estilos por componente podem ser mantidos em CSS de escopo local, por exemplo `components/Header/Header.css`, ou conteúdo global simples se a base for pequena.
- Cada componente reutilizável usa classe única prefixada para evitar colisões, ex: `.header`, `.hero`, `.card`.
- Usar CSS moderno e flexbox/grid para layout responsivo.
- Manter a lógica de estilos simples, evitando preprocessadores desnecessários.

### 4. Padronização de tipagem
- `app/page.ts` e `app/layout.tsx` usam TypeScript para tipagem de props, dados e metadados.
- Componentes `.jsx` aceitam props tipadas via JSDoc ou via importação Typescript se necessário.
- Tipos compartilhados podem ser definidos em `lib/types.ts` apenas se necessário para dados de conteúdo.
- Estruturar props com nomes claros e limites objetivos: `title`, `description`, `items`, `onAction`.

### 5. Tratamento de assets e imagens
- Armazenar imagens em `public/images`.
- Usar formatos otimizados como WebP e PNG/JPG adaptados.
- Priorizar imagens leves na primeira dobra e usar SVGs para ícones sempre que possível.
- Usar Next Image quando estiver disponível ou `img` com `width`, `height` e `alt` para performance e acessibilidade.
- Evitar imagens grandes desnecessárias; compressão e dimensionamento corretos.

### 6. Metadados e SEO local
- `app/layout.tsx` define `<html lang="pt-BR">` e metadados globais.
- `lib/seo.ts` contém título, descrição, keywords locais, endereço e dados estruturados básicos.
- `page.ts` exporta `metadata` ou `<Head>` com propriedades específicas da home.
- Garantir uso correto de tags semânticas (`header`, `main`, `section`, `footer`, `address`).
- Incluir conteúdo local estruturado em texto, como cidade/bairro e formas de contato.

### 7. Performance como requisito técnico
- Usar imagens responsivas otimizadas e lazy loading onde apropriado.
- Manter CSS leve e evitar dependências externas pesadas.
- Minimizar scripts de terceiros.
- Utilizar markup estático para a home, favorecendo renderização rápida.
- Garantir que o HTML seja semântico e o CSS não cause reflows desnecessários.

### 8. Acessibilidade mínima obrigatória
- Contraste de cores adequado.
- Navegabilidade por teclado em botões e links.
- `aria-label` ou `aria-labelledby` quando necessário.
- `alt` em todas as imagens relevantes.
- Elementos interativos como botões e links com foco visível.
- Formularios simples e etiquetados corretamente.

### 9. Segurança básica
- Evitar injeção de HTML ou uso inseguro de `dangerouslySetInnerHTML`.
- Validar dados no frontend quando houver formulários ou entrada do usuário.
- Manter dependências atualizadas e usar somente bibliotecas confiáveis.
- Garantir que a página estática não expõe dados sensíveis.

## Component Strategy

### Componentes reutilizáveis
- `SectionHeading`: usa título, subtítulo e ajuda a uniformizar seções.
- `CTAButton`: botão consistente para ações principais e secundárias.
- `Card`: exibe serviços, pacotes e produtos com mesmo padrão visual.
- `Header` e `Footer`: navegação e informações globais reutilizáveis.
- `TestimonialCard`: se necessário, componente filho para depoimentos.
- `FAQItem`: componente para item de pergunta e resposta.

### Organização dos componentes
- Cada componente em `components/<ComponentName>/<ComponentName>.jsx`.
- Estilos locais podem acompanhar em `components/<ComponentName>/<ComponentName>.css`.
- Reutilizar componentes nos blocos de seções sempre que padrões visuais se repetem.

## Strategy for Forms

- A página inicial usa um formulário de contato simples ou link para WhatsApp.
- Formulário deve ter campos mínimos e claros: nome, telefone/email, mensagem.
- Usar `type="tel"` e `type="email"` quando aplicável.
- Incluir validação básica no frontend: campos obrigatórios, formatos de email.
- Usar `aria-describedby` para mensagens de erro e instruções.
- Estruturar o formulário para ser facilmente adaptado a envio real no futuro.

## Quality Criteria

- Componentes isolados por responsabilidade.
- Estrutura de pastas clara e previsível.
- Estilos organizados e sem duplicação desnecessária.
- Mobile-first implementado em todos os blocos.
- HTML semântico e com uso correto de elementos de seção.
- Metadados SEO e conteúdo local prontos.
- Acessibilidade mínima implementada.
- Código limpo e fácil de estender.

## Validation Strategy

### Responsividade
- Verificar layout em pontos de quebra mobile, tablet e desktop.
- Garantir legibilidade em telas pequenas.
- Testar nav mobile e seções empilhadas corretamente.

### Acessibilidade
- Navegar usando teclado e confirmar foco visível.
- Verificar textos alternativos e labels de formulário.
- Conferir contraste de cor em elementos de texto e botões.

### Fluxos principais
- Usuário encontra proposta e CTA na primeira dobra.
- Usuário percebe os serviços e pacotes com clareza.
- Usuário localiza contato, localização e agendamento rapidamente.
- Usuário vê prova social e diferenciais antes de decidir.

## Next Steps

1. Configurar o projeto Next.js com TypeScript e CSS.
2. Criar `app/layout.tsx`, `app/page.ts` e `app/globals.css`.
3. Implementar componentes principais em `app/components/*`.
4. Definir metadados SEO em `lib/seo.ts`.
5. Incluir imagens otimizadas em `public/images`.
6. Validar design em mobile e desktop usando o protótipo de home.
7. Ajustar acessibilidade e performance antes de finalizar.
```
