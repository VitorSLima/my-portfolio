export type Locale = "pt" | "en";

export type ProjectSlug = "estudai" | "beautydesk" | "comandei" | "torcida-veste";

export const translations = {
  pt: {
    // Header
    nav: {
      skipToContent: "Pular para o conteúdo",
      home: "Home",
      work: "Trabalho",
      experience: "Experiência",
      services: "Serviços",
      contact: "Contato",
      languageSelection: "Seleção de idioma",
      mainLabel: "Navegação principal",
    },
    // Metadados da página (título e descrição da aba)
    meta: {
      title: "Vitor Lima | Engenheiro de Software",
      description:
        "Engenheiro de Software com experiência em back-end e front-end e especialização em APIs RESTful.",
    },
    // Hero
    hero: {
      greeting: "Hello World! Meu nome é",
      role: "e sou",
      title: "Engenheiro de Software",
      scrollLabel: "Rolar para os projetos",
      available: "Disponível para novos projetos",
      summary:
        "Back-end e front-end, com especialização em APIs RESTful. Otimizo sistemas, integro serviços e entrego soluções que geram resultado.",
      viewProjects: "Ver projetos",
      card: { focusKey: "foco", focus: "APIs RESTful", stackKey: "stack", projectsKey: "projetos", location: "Três Lagoas, MS" },
      description:
        "Sou de Três Lagoas, MS, com experiência em back-end e front-end e especialização em APIs RESTful. Já atuei com otimização de sistemas, integração de serviços e melhoria contínua, sempre focado em entregar soluções de qualidade que gerem resultados. Também fui professor de desenvolvimento web e hoje oriento agentes de IA no meu fluxo de trabalho.",
    },
    // Work
    work: {
      label: "Meu trabalho",
      title: "Veja os projetos em destaque",
      projectTabsLabel: "Selecionar projeto",
    },
    // Experience
    experience: {
      label: "Experiência",
      title: "Experiência em números",
      bars: { before: "Antes", after: "Depois" },
      stats: [
        { value: "3+", title: "anos de experiência", label: "Trabalhando com desenvolvimento web profissionalmente desde 05/2023." },
        { value: "−70%", title: "menos custo de infraestrutura", label: "Reduzi o gasto mensal do ambiente de testes de US$ 66 para US$ 19 ao achar a causa: logs acumulados sem limpeza." },
        { value: "IA", title: "orquestração de agentes no desenvolvimento", label: "Oriento agentes de IA (Claude Code) a implementar funcionalidades a partir de planos técnicos que eu especifico, com revisão de código e TDD." },
      ],
    },
    // Services
    services: {
      label: "Meus serviços",
      title: "Como posso ajudar o seu negócio",
      items: [
        {
          title: "Websites e Aplicativos",
          description:
            "Interfaces web com React e Next.js, como as do BeautyDesk, do Comandei e da Torcida Veste.",
        },
        {
          title: "API e banco de dados",
          description:
            "APIs com Node.js, Express, Fastify, NestJS e AdonisJS, bancos PostgreSQL, MySQL e MongoDB, cache com Redis e pagamentos com Stripe.",
        },
        {
          title: "DevOps",
          description:
            "Pipelines de CI/CD, containers com Docker e armazenamento de arquivos no Amazon S3 e no Cloudflare R2.",
        },
      ],
    },
    // Contact
    contact: {
      label: "Contato",
      title: "Gostou do meu trabalho? Vamos conversar",
      description: "Entre em contato ou acompanhe as minhas redes sociais!",
      copyEmail: "Copiar",
      copiedEmail: "Copiado",
      copyEmailLabel: "Copiar e-mail",
      copiedEmailLabel: "E-mail copiado!",
      externalLink: "link externo",
    },
    // Rodapé
    footer: {
      backToTop: "Voltar ao topo",
      rights: "Vitor dos Santos Lima",
    },
    // Página 404
    notFound: {
      eyebrow: "404 — Não encontrada",
      title: "Página não encontrada",
      description:
        "O link que você acessou não existe ou foi movido. Verifique o endereço ou volte para o início.",
      backHome: "Voltar ao início",
    },
    // Currículo
    cv: {
      download: "Baixar CV",
    },
    // Rótulos da página e do card de projeto
    project: {
      viewSite: "Visitar site",
      viewRepo: "Ver código",
      viewDetails: "Detalhes",
      statusOpen: "Projeto pessoal · código aberto",
      statusPrivate: "Produto SaaS · código privado",
      previousProject: "Projeto anterior",
      nextProjectArrow: "Próximo projeto",
      back: "Voltar aos projetos",
      features: "Funcionalidades",
      decisions: "Decisões técnicas",
      nextProject: "Próximo projeto",
      stack: "Tecnologias",
      previous: "Imagem anterior",
      next: "Próxima imagem",
      zoom: "Ampliar imagem",
      close: "Fechar",
      galleryLabel: "Galeria de imagens",
    },
    // Projects
    projects: {
      estudai: {
        title: "EstudAI",
        tagline: "Flashcards e questões gerados por IA a partir do seu material",
        description:
          "App de estudo com IA: o estudante envia PDF, fotos, prints ou slides, e a IA extrai o conteúdo e monta um caderno com flashcards de revisão espaçada e questões de múltipla escolha ou certo e errado. Front em React e API em Hono rodam juntos em um único Cloudflare Worker.",
        features: [
          "Upload de PDF, imagens, fotos (inclusive HEIC) e PPTX, com arrastar e colar print",
          "Geração de flashcards e questões com o Google Gemini",
          "Flashcards com revisão espaçada (FSRS)",
          "Questões de múltipla escolha ou certo e errado, do fácil ao difícil",
          "Login com Google e cota grátis de 10 gerações por mês",
          "Cadernos salvos no próprio navegador (IndexedDB)",
        ],
        decisions: [
          "Front (Vite + React) e API (Hono) servidos pelo mesmo Cloudflare Worker, com deploy automático pelo GitHub Actions.",
          "Os cadernos ficam só no navegador; o servidor guarda a conta, a assinatura e a contagem do mês (D1).",
          "A rota de geração checa sessão, cota por conta e limite por IP (Durable Object) antes de ler os arquivos, que são validados pelos magic bytes.",
          "Cascata de modelos do Gemini: só passa ao próximo quando o atual está sobrecarregado (429 ou 503), e a vaga da cota volta quando a falha acontece antes da geração.",
          "Content-Security-Policy sem unsafe-inline nem unsafe-eval, coberta por teste.",
        ],
        screenshots: {
          inicio: "Novo caderno: upload de arquivos e opções de geração",
          cadernos: "Lista de cadernos salvos, com os cards para revisar",
          caderno: "Caderno com flashcards e questões gerados pela IA",
          estudo: "Estudo de flashcards com revisão espaçada",
          questoes: "Resolução de questões com gabarito comentado",
        },
      },
      beautydesk: {
        title: "BeautyDesk",
        tagline: "Agendamento online para negócios de beleza",
        description:
          "Plataforma de agendamento para barbearias, salões e outros negócios de beleza. O cliente encontra o estabelecimento e reserva um horário; o profissional gerencia agenda, serviços, equipe e financeiro em um painel próprio, com notificações e assinatura do plano.",
        features: [
          "Busca de estabelecimentos e reserva de horário online",
          "Painel do profissional com agenda, clientes e financeiro",
          "Cadastro de serviços e equipe",
          "Notificações de agendamento",
          "Assinatura de plano com Stripe",
          "Painel administrativo da plataforma",
        ],
        decisions: [
          "Deixou de ser exclusivo para barbearias e passou a atender qualquer negócio de beleza.",
          "Notificações de agendamento.",
          "Assinatura de plano integrada ao Stripe.",
          "Painel administrativo da plataforma, com triagem do log de erros.",
        ],
        screenshots: {
          estabelecimento: "Página do estabelecimento com serviços e reserva",
          servicos: "Gestão de serviços no painel do profissional",
          financeiro: "Financeiro do profissional",
        },
      },
      comandei: {
        title: "Comandei",
        tagline: "Comandas para bares e restaurantes",
        description:
          "Sistema de atendimento por mesa para bares e restaurantes. O atendente escolhe a mesa e lança os itens do cardápio; o dono acompanha as contas abertas, fecha cada conta com desconto, taxa de serviço e divisão por pessoas, e consulta histórico e financeiro. Cada estabelecimento vê só os próprios dados.",
        features: [
          "Mapa de mesas com contas abertas",
          "Lançamento de pedidos pelo atendente",
          "Fechamento com desconto, taxa de serviço e divisão por pessoas",
          "Cardápio e equipe gerenciados pelo dono",
          "Histórico e financeiro",
          "Vários estabelecimentos com dados isolados",
          "Assinatura com 7 dias grátis via Stripe",
        ],
        decisions: [
          "Cada estabelecimento tem dados isolados; o login usa o formato usuario@identificador.",
          "As regras de fechamento de conta (desconto, taxa de serviço, divisão por pessoas) ficam em um módulo próprio, coberto por testes.",
          "Toda escrita passa por Server Actions, e a permissão de cada papel (atendente ou dono) é checada no servidor, não só escondida na interface.",
          "Assinatura no Stripe com 7 dias grátis; uma disputa de pagamento suspende o estabelecimento.",
        ],
        screenshots: {
          mesas: "Mapa de mesas com contas abertas",
          pedido: "Lançamento de pedidos da mesa",
          fechamento: "Fechamento de conta",
          cardapio: "Gestão do cardápio",
          financeiro: "Resumo financeiro",
        },
      },
      "torcida-veste": {
        title: "Torcida Veste",
        tagline: "Loja virtual de artigos esportivos",
        description:
          "Loja online de camisetas, conjuntos e meias esportivas, projeto pessoal com front-end em Next.js e API própria em NestJS. O cliente navega pelo catálogo e pelas ofertas, monta o carrinho com cupom de desconto e paga pelo Stripe Checkout (modo de teste); depois acompanha os pedidos na própria conta.",
        features: [
          "Catálogo com busca, categorias, ligas e página de ofertas com desconto em %",
          "Página de produto com galeria, estoque e avaliações",
          "Carrinho com cupom de desconto e cálculo de frete",
          "Login com e-mail e senha ou conta Google",
          "Pagamento com Stripe Checkout e confirmação por webhook",
          "Página Meus pedidos com o status de cada compra",
        ],
        decisions: [
          "O carrinho fica no navegador e o login só é exigido ao finalizar a compra.",
          "A API recalcula preços, estoque, cupom e frete a partir do banco; o valor enviado pelo front nunca é confiado.",
          "As regras de preço (centavos, cupom e frete) ficam em funções puras, cobertas por testes.",
          "O webhook do Stripe valida a assinatura e é idempotente: reprocessar o mesmo evento não altera o pedido.",
          "Permissões por papel (usuário ou admin) aplicadas na API, e o login com Google troca um código de uso único por tokens, sem expô-los na URL.",
        ],
        screenshots: {
          inicio: "Página inicial com ofertas",
          catalogo: "Catálogo de produtos por categoria",
          produto: "Página de produto com preço promocional",
          carrinho: "Carrinho com cupom, frete e total",
        },
      },
    },
  },
  en: {
    // Header
    nav: {
      skipToContent: "Skip to content",
      home: "Home",
      work: "Work",
      experience: "Experience",
      services: "Services",
      contact: "Contact",
      languageSelection: "Language selection",
      mainLabel: "Primary navigation",
    },
    // Page metadata (tab title and description)
    meta: {
      title: "Vitor Lima | Software Engineer",
      description:
        "Software Engineer with experience in back-end and front-end development and a specialty in RESTful APIs.",
    },
    // Hero
    hero: {
      greeting: "Hello World! My name is",
      role: "and I'm a",
      title: "Software Engineer",
      scrollLabel: "Scroll to projects",
      available: "Available for new projects",
      summary:
        "Back-end and front-end, specialized in RESTful APIs. I optimize systems, integrate services and deliver solutions that produce results.",
      viewProjects: "View projects",
      card: { focusKey: "focus", focus: "RESTful APIs", stackKey: "stack", projectsKey: "projects", location: "Três Lagoas, Brazil" },
      description:
        "I'm from Três Lagoas, Brazil, with experience in back-end and front-end development and a specialty in RESTful APIs. I have worked on system optimization, service integration and continuous improvement, always focused on delivering quality solutions that produce results. I was also a web development teacher, and today I direct AI agents in my workflow.",
    },
    // Work
    work: {
      label: "My work",
      title: "See featured projects",
      projectTabsLabel: "Select project",
    },
    // Experience
    experience: {
      label: "Experience",
      title: "Experience in numbers",
      bars: { before: "Before", after: "After" },
      stats: [
        { value: "3+", title: "years of experience", label: "Working with web development professionally since 05/2023." },
        { value: "−70%", title: "lower infrastructure cost", label: "Cut the monthly cost of the testing environment from US$ 66 to US$ 19 by finding the cause: logs piling up with no cleanup." },
        { value: "AI", title: "AI agent orchestration in development", label: "I direct AI agents (Claude Code) to implement features from technical plans that I specify, with code review and TDD." },
      ],
    },
    // Services
    services: {
      label: "My services",
      title: "How I can help your business",
      items: [
        {
          title: "Websites & Apps",
          description:
            "Web interfaces with React and Next.js, like those of BeautyDesk, Comandei and Torcida Veste.",
        },
        {
          title: "API & Database",
          description:
            "APIs with Node.js, Express, Fastify, NestJS and AdonisJS, PostgreSQL, MySQL and MongoDB databases, Redis caching and Stripe payments.",
        },
        {
          title: "DevOps",
          description:
            "CI/CD pipelines, Docker containers and file storage on Amazon S3 and Cloudflare R2.",
        },
      ],
    },
    // Contact
    contact: {
      label: "Contact",
      title: "Liked my work? Let's talk",
      description: "Get in touch or follow my social media!",
      copyEmail: "Copy",
      copiedEmail: "Copied",
      copyEmailLabel: "Copy email",
      copiedEmailLabel: "Email copied!",
      externalLink: "external link",
    },
    // Footer
    footer: {
      backToTop: "Back to top",
      rights: "Vitor dos Santos Lima",
    },
    // 404 Page
    notFound: {
      eyebrow: "404 — Not Found",
      title: "Page not found",
      description:
        "The link you followed does not exist or has been moved. Check the address or return home.",
      backHome: "Back to home",
    },
    // Resume
    cv: {
      download: "Download CV",
    },
    // Project page and card labels
    project: {
      viewSite: "Visit site",
      viewRepo: "View code",
      viewDetails: "Details",
      statusOpen: "Personal project · open source",
      statusPrivate: "SaaS product · private code",
      previousProject: "Previous project",
      nextProjectArrow: "Next project",
      back: "Back to projects",
      features: "Features",
      decisions: "Technical decisions",
      nextProject: "Next project",
      stack: "Tech stack",
      previous: "Previous image",
      next: "Next image",
      zoom: "Enlarge image",
      close: "Close",
      galleryLabel: "Image gallery",
    },
    // Projects
    projects: {
      estudai: {
        title: "EstudAI",
        tagline: "AI-generated flashcards and quizzes from your study material",
        description:
          "AI study app: students upload PDFs, photos, screenshots or slides, and the AI extracts the content and builds a notebook with spaced-repetition flashcards and multiple-choice or true/false questions. The React front end and the Hono API run together on a single Cloudflare Worker.",
        features: [
          "Upload PDFs, images, photos (HEIC included) and PPTX, with drag and drop and pasted screenshots",
          "Flashcard and question generation with Google Gemini",
          "Flashcards with spaced repetition (FSRS)",
          "Multiple-choice or true/false questions, from easy to hard",
          "Google login and a free quota of 10 generations per month",
          "Notebooks saved in the browser itself (IndexedDB)",
        ],
        decisions: [
          "Front end (Vite + React) and API (Hono) served by the same Cloudflare Worker, with automatic deploys through GitHub Actions.",
          "Notebooks live only in the browser; the server stores the account, the subscription and the monthly count (D1).",
          "The generation route checks the session, the account quota and a per-IP limit (Durable Object) before reading the files, which are validated by magic bytes.",
          "Gemini model cascade: it only moves to the next model when the current one is overloaded (429 or 503), and the quota slot is refunded when the failure happens before generation.",
          "Content-Security-Policy without unsafe-inline or unsafe-eval, covered by a test.",
        ],
        screenshots: {
          inicio: "New notebook: file upload and generation options",
          cadernos: "Saved notebooks list, with the cards due for review",
          caderno: "Notebook with AI-generated flashcards and questions",
          estudo: "Flashcard study with spaced repetition",
          questoes: "Solving questions with commented answer key",
        },
      },
      beautydesk: {
        title: "BeautyDesk",
        tagline: "Online booking for beauty businesses",
        description:
          "A booking platform for barbershops, salons and other beauty businesses. Customers find a place and book a time slot; professionals manage their schedule, services, team and revenue from their own dashboard, with notifications and plan subscriptions.",
        features: [
          "Business search and online booking",
          "Professional dashboard with schedule, clients and revenue",
          "Service and team management",
          "Booking notifications",
          "Plan subscriptions with Stripe",
          "Platform admin panel",
        ],
        decisions: [
          "It stopped being barbershop-only and now serves any beauty business.",
          "Booking notifications.",
          "Plan subscription integrated with Stripe.",
          "Platform admin panel, with triage of the error log.",
        ],
        screenshots: {
          estabelecimento: "Business page with services and booking",
          servicos: "Service management in the professional dashboard",
          financeiro: "Professional revenue overview",
        },
      },
      comandei: {
        title: "Comandei",
        tagline: "Tab management for bars and restaurants",
        description:
          "A table service system for bars and restaurants. Staff pick a table and add items from the menu; the owner tracks open tabs, closes each one with discounts, service charge and bill splitting, and reviews history and revenue. Each business only sees its own data.",
        features: [
          "Table map with open tabs",
          "Order entry by staff",
          "Checkout with discounts, service charge and bill splitting",
          "Menu and team managed by the owner",
          "History and revenue",
          "Multiple businesses with isolated data",
          "Subscription with a 7-day free trial via Stripe",
        ],
        decisions: [
          "Each business has isolated data; login uses a username@identifier format.",
          "Tab closing rules (discount, service charge, bill splitting) live in their own module, covered by tests.",
          "Every write goes through Server Actions, and each role (staff or owner) is checked on the server, not just hidden in the UI.",
          "Stripe subscription with a 7-day trial; a payment dispute suspends the business.",
        ],
        screenshots: {
          mesas: "Table map with open tabs",
          pedido: "Order entry for a table",
          fechamento: "Closing a tab",
          cardapio: "Menu management",
          financeiro: "Revenue summary",
        },
      },
      "torcida-veste": {
        title: "Torcida Veste",
        tagline: "Online store for sports apparel",
        description:
          "An online store for jerseys, sets and sports socks, a personal project with a Next.js front end and its own NestJS API. Customers browse the catalog and deals, build a cart with a discount coupon and pay through Stripe Checkout (test mode), then follow their orders from their account.",
        features: [
          "Catalog with search, categories, leagues and a deals page with % discounts",
          "Product page with gallery, stock status and ratings",
          "Cart with discount coupon and shipping calculation",
          "Login with email and password or a Google account",
          "Payment with Stripe Checkout and webhook confirmation",
          "My orders page with the status of each purchase",
        ],
        decisions: [
          "The cart lives in the browser and login is only required at checkout.",
          "The API recalculates prices, stock, coupon and shipping from the database; the amount sent by the front end is never trusted.",
          "Pricing rules (cents, coupon and shipping) live in pure functions, covered by tests.",
          "The Stripe webhook verifies the signature and is idempotent: reprocessing the same event does not change the order.",
          "Role-based permissions (user or admin) enforced in the API, and Google login swaps a one-time code for tokens, never exposing them in the URL.",
        ],
        screenshots: {
          inicio: "Home page with deals",
          catalogo: "Product catalog by category",
          produto: "Product page with sale price",
          carrinho: "Cart with coupon, shipping and total",
        },
      },
    },
  },
};

export type ProjectText = {
  title: string;
  tagline: string;
  description: string;
  features: string[];
  decisions: string[];
  screenshots: Record<string, string>;
};

export type Translations = {
  nav: {
    skipToContent: string;
    home: string;
    work: string;
    experience: string;
    services: string;
    contact: string;
    languageSelection: string;
    mainLabel: string;
  };
  meta: {
    title: string;
    description: string;
  };
  hero: {
    greeting: string;
    role: string;
    title: string;
    scrollLabel: string;
    available: string;
    summary: string;
    viewProjects: string;
    card: { focusKey: string; focus: string; stackKey: string; projectsKey: string; location: string };
    description: string;
  };
  work: {
    label: string;
    title: string;
    projectTabsLabel: string;
  };
  experience: {
    label: string;
    title: string;
    bars: { before: string; after: string };
    stats: Array<{ value: string; title: string; label: string }>;
  };
  footer: {
    backToTop: string;
    rights: string;
  };
  notFound: {
    eyebrow: string;
    title: string;
    description: string;
    backHome: string;
  };
  services: {
    label: string;
    title: string;
    items: Array<{
      title: string;
      description: string;
    }>;
  };
  contact: {
    label: string;
    title: string;
    description: string;
    copyEmail: string;
    copiedEmail: string;
    copyEmailLabel: string;
    copiedEmailLabel: string;
    externalLink: string;
  };
  cv: {
    download: string;
  };
  project: {
    viewSite: string;
    viewRepo: string;
    viewDetails: string;
    statusOpen: string;
    statusPrivate: string;
    previousProject: string;
    nextProjectArrow: string;
    back: string;
    features: string;
    decisions: string;
    nextProject: string;
    stack: string;
    previous: string;
    next: string;
    zoom: string;
    close: string;
    galleryLabel: string;
  };
  projects: Record<ProjectSlug, ProjectText>;
};
