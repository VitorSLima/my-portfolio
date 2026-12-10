# Vitor Lima | Software Engineer Portfolio

A modern, responsive portfolio website built to showcase my skills and projects as a Software Engineer seeking international opportunities.

## About

This portfolio serves as my professional showcase, highlighting personal projects and technical expertise. Built with modern technologies and best practices, it demonstrates my capabilities in creating clean, performant, and user-friendly web applications.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** TailwindCSS 4 + DaisyUI 5
- **Icons:** Lucide React
- **Fonts:** Google Fonts (Schibsted Grotesk, JetBrains Mono)

## Features

- Responsive design optimized for all devices
- Dark theme with modern UI/UX
- Bilingual support (English/Portuguese) with accessible language switcher and localized 404 page
- Interactive project showcase and image gallery carousel with tabbed controls, keyboard arrow navigation, swipe gestures, and slide counters
- Accessible UI components with semantic markup, ARIA landmark/group labels, live-region clipboard feedback, and skip-to-content navigation
- SEO-ready architecture with dynamic `sitemap.ts`, `robots.ts`, per-project OpenGraph/keywords, and JSON-LD structured data for home and project pages
- Quick email clipboard copy action with fallback support and real-time localized feedback
- Progressive Web App (PWA) manifest and themed viewport metadata
- Baseline HTTP security headers configured in `next.config.ts`
- Smooth scroll navigation and scroll-reveal animations respecting `prefers-reduced-motion` across CSS and JavaScript
- Optimized images with Next.js Image component
- Clean component architecture

## Sections

- **Home:** Introduction and tech stack
- **Work:** Featured projects showcase
- **Experience:** Career milestones and impact metrics
- **Services:** Professional services offered
- **Contact:** Social links and contact information

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Run type check and tests
npm run typecheck
npm test

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

### Error monitoring (optional)

Browser errors can be sent to Sentry (errors only: no tracing, logs, Replay or Feedback). It stays off, and the SDK is not even downloaded, unless `NEXT_PUBLIC_SENTRY_DSN` is set to an EU-region DSN (`*.ingest.de.sentry.io`). Personal data is scrubbed before sending (`lib/observability/`). See `.env.example`; `SENTRY_AUTH_TOKEN` is only for uploading source maps at build time.

## Contact

- **LinkedIn:** [vitors-lima](https://www.linkedin.com/in/vitors-lima/)
- **GitHub:** [VitorSLima](https://github.com/VitorSLima)
- **Email:** dev.vitorlima@gmail.com

---

# Vitor Lima | Portfólio Engenheiro de Software

Um site de portfólio moderno e responsivo construído para exibir minhas habilidades e projetos como Engenheiro de Software buscando oportunidades internacionais.

## Sobre

Este portfólio serve como minha vitrine profissional, destacando projetos pessoais e expertise técnica. Construído com tecnologias modernas e boas práticas, demonstra minhas capacidades em criar aplicações web limpas, performáticas e amigáveis ao usuário.

## Stack Tecnológica

- **Framework:** Next.js 16 (App Router)
- **Linguagem:** TypeScript
- **Estilização:** TailwindCSS 4 + DaisyUI 5
- **Ícones:** Lucide React
- **Fontes:** Google Fonts (Schibsted Grotesk, JetBrains Mono)

## Funcionalidades

- Design responsivo otimizado para todos os dispositivos
- Tema escuro com UI/UX moderna
- Suporte bilíngue (Inglês/Português) com seletor de idioma acessível e página 404 localizada
- Vitrine interativa de projetos e carrossel de imagens com abas, navegação por teclado, gestos de toque (swipe) e contador de slides
- Componentes acessíveis com marcação semântica, rótulos ARIA para landmarks/grupos, feedback via `aria-live` na cópia de e-mail e link para pular para o conteúdo
- Arquitetura preparada para SEO com `sitemap.ts`, `robots.ts`, OpenGraph/palavras-chave por projeto e dados estruturados JSON-LD na home e nas páginas de projeto
- Ação rápida de cópia de e-mail para a área de transferência com fallback e feedback localizado em tempo real
- Manifesto para Progressive Web App (PWA) e metadados de viewport temáticos
- Cabeçalhos HTTP de segurança configurados no `next.config.ts`
- Navegação com scroll suave e animações de entrada respeitando `prefers-reduced-motion` no CSS e no JavaScript
- Imagens otimizadas com componente Next.js Image
- Arquitetura de componentes limpa

## Seções

- **Home:** Introdução e stack tecnológica
- **Trabalho:** Vitrine de projetos em destaque
- **Experiência:** Marcos de carreira e métricas de impacto
- **Serviços:** Serviços profissionais oferecidos
- **Contato:** Links sociais e informações de contato

## Como Executar

```bash
# Instalar dependências
npm install

# Executar servidor de desenvolvimento
npm run dev

# Checagem de tipos e testes
npm run typecheck
npm test

# Build para produção
npm run build
```

Abra [http://localhost:3000](http://localhost:3000) para visualizar o portfólio.

### Monitoramento de erros (opcional)

Os erros do navegador podem ir para o Sentry (só erros: sem tracing, logs, Replay ou Feedback). Fica desligado, e o SDK nem é baixado, a menos que `NEXT_PUBLIC_SENTRY_DSN` tenha um DSN da região UE (`*.ingest.de.sentry.io`). Dados pessoais são removidos antes do envio (`lib/observability/`). Veja o `.env.example`; o `SENTRY_AUTH_TOKEN` serve só para enviar source maps no build.

## Contato

- **LinkedIn:** [vitors-lima](https://www.linkedin.com/in/vitors-lima/)
- **GitHub:** [VitorSLima](https://github.com/VitorSLima)
- **Email:** dev.vitorlima@gmail.com
