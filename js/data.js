/*
 * Conteúdo do portfólio.
 * Para mudar textos, projetos ou links, edite só este arquivo.
 * Cada texto tem versão em português (pt) e inglês (en).
 */
window.PORTFOLIO = {
  profile: {
    name: "Expedito Farias de Melo",
    shortName: "Expedito Farias",
    role: { pt: "Desenvolvedor Full Stack Júnior", en: "Junior Full Stack Developer" },
    location: { pt: "Boa Viagem – CE, Brasil", en: "Boa Viagem – CE, Brazil" },
    workMode: { pt: "Remoto", en: "Remote" },
    email: "expedito.farias.melo2003@gmail.com",
    github: "https://github.com/ExpeditoZ",
    githubLabel: "github.com/ExpeditoZ",
    linkedin: "https://www.linkedin.com/in/expedito-farias-de-melo-259b55342/",
    linkedinLabel: "linkedin.com/in/expedito-farias-de-melo",
    summary: {
      pt: "Desenvolvedor Full Stack Júnior. Construo aplicações web e desktop de ponta a ponta com <b>React, TypeScript, Python/FastAPI e PostgreSQL/Supabase</b>. Entreguei o <b>ProspectFlow</b>, uma aplicação desktop comercial feita sob demanda para um cliente. Também coloquei no ar o <b>VitriniZ</b>, marketplace de comércio local com loja e catálogo reais. Hoje sou estagiário de desenvolvimento na <b>Meridas AI</b> e tutor de Python na <b>Kodland</b>.",
      en: "Junior Full Stack Developer. I build web and desktop applications end to end with <b>React, TypeScript, Python/FastAPI and PostgreSQL/Supabase</b>. I delivered <b>ProspectFlow</b>, a commercial desktop application built for a client. I also launched <b>VitriniZ</b>, a local-commerce marketplace with a real store and catalog. Today I am a software development intern at <b>Meridas AI</b> and a Python tutor at <b>Kodland</b>."
    },
    tags: {
      pt: ["Full Stack", "SaaS", "Automação", "IA aplicada", "EdTech"],
      en: ["Full Stack", "SaaS", "Automation", "Applied AI", "EdTech"]
    },
    education: [
      {
        course: { pt: "Tecnologia em Análise e Desenvolvimento de Sistemas", en: "Associate degree in Systems Analysis and Development" },
        school: "Instituto Federal do Ceará (IFCE), Campus Boa Viagem",
        period: { pt: "2023 – jan/2027 (conclusão prevista)", en: "2023 – Jan 2027 (expected)" }
      },
      {
        course: { pt: "Técnico em Redes de Computadores", en: "Technical degree in Computer Networks" },
        school: "Instituto Federal do Ceará (IFCE)",
        period: { pt: "2019 – 2023", en: "2019 – 2023" }
      }
    ],
    courses: [
      "Bootcamp em Engenharia de IA — Triggo AI (120h)",
      "Algorithms and Data Structures — NeetCode (25h)",
      "Fundamentos de Engenharia de Dados — Data Science Academy (24h)",
      "AWS Cloud Practitioner Essentials — AWS Skill Builder (13h)",
      "JavaScript ES6+, HTML/CSS, CSS Grid, Flexbox e UI Design — Origamid"
    ],
    languages: {
      pt: "Português: nativo · Inglês: intermediário · Espanhol: intermediário",
      en: "Portuguese: native · English: intermediate · Spanish: intermediate"
    }
  },

  experience: [
    {
      id: "meridas",
      company: "Meridas AI Tecnologia e Inteligência",
      role: { pt: "Estagiário em Desenvolvimento de Software e Automação", en: "Software Development & Automation Intern" },
      period: { pt: "out/2026 – atual", en: "Oct 2026 – present" },
      place: { pt: "Remoto", en: "Remote" },
      current: true,
      bullets: {
        pt: [
          "Desenvolvimento e evolução de uma plataforma SaaS B2B com React, TypeScript, Vite, Node.js/Fastify e PostgreSQL.",
          "Validação de funcionalidades, investigação de falhas e testes automatizados, incluindo fluxos de integração e ponta a ponta.",
          "Versionamento com Git e pull requests, integração contínua e validações em desenvolvimento e homologação."
        ],
        en: [
          "Building and evolving a B2B SaaS platform with React, TypeScript, Vite, Node.js/Fastify and PostgreSQL.",
          "Feature validation, bug investigation and automated tests, including integration and end-to-end flows.",
          "Git and pull-request workflow, continuous integration and checks in development and staging."
        ]
      },
      tech: ["React", "TypeScript", "Node.js", "Fastify", "PostgreSQL", "CI"]
    },
    {
      id: "kodland",
      company: "Kodland",
      role: { pt: "Tutor de Python", en: "Python Tutor" },
      period: { pt: "fev/2026 – atual", en: "Feb 2026 – present" },
      place: { pt: "Remoto", en: "Remote" },
      current: true,
      bullets: {
        pt: [
          "Oriento projetos em Python: lógica, estruturas de dados, funções e orientação a objetos.",
          "Faço revisão de código e investigo bugs reproduzindo cenários, lendo mensagens de erro e testando hipóteses.",
          "Adapto explicações técnicas ao nível de cada estudante, em ambiente totalmente remoto."
        ],
        en: [
          "I guide Python projects: logic, data structures, functions and object-oriented programming.",
          "I review code and investigate bugs by reproducing scenarios, reading error messages and testing hypotheses.",
          "I adapt technical explanations to each student's level, fully remote."
        ]
      },
      tech: ["Python", { pt: "POO", en: "OOP" }, "Code review", "Debugging"]
    },
    {
      id: "cidits",
      company: "CIDITS – Instituto Federal do Ceará",
      role: { pt: "Desenvolvedor Back-end / Visão Computacional", en: "Back-end Developer / Computer Vision" },
      period: { pt: "jan/2024 – fev/2026", en: "Jan 2024 – Feb 2026" },
      place: { pt: "Boa Viagem – CE", en: "Boa Viagem – CE, Brazil" },
      current: false,
      bullets: {
        pt: [
          "Rotinas de detecção, processamento e análise de pavimentos com Python e OpenCV, em projeto de pesquisa aplicada.",
          "Pipelines com Pandas e NumPy para limpar, padronizar e validar dados em escala de GB.",
          "Análises e gráficos com Matplotlib e Jupyter; apoio à integração com o aplicativo móvel de coleta e documentação técnica."
        ],
        en: [
          "Pavement detection, processing and analysis routines with Python and OpenCV, in an applied research project.",
          "Pandas and NumPy pipelines to clean, standardize and validate GB-scale datasets.",
          "Analyses and charts with Matplotlib and Jupyter; supported the integration with the mobile data-collection app and wrote technical documentation."
        ]
      },
      tech: ["Python", "OpenCV", "Pandas", "NumPy", "Jupyter", "Git"]
    }
  ],

  projectFolders: [
    { id: "produtos", label: { pt: "Produtos", en: "Products" } },
    { id: "projetos", label: { pt: "Outros projetos", en: "Other projects" } }
  ],

  projects: [
    {
      id: "prospectflow",
      folder: "produtos",
      title: "ProspectFlow",
      period: { pt: "Projeto comercial", en: "Commercial project" },
      badge: { pt: "Comercial · entregue", en: "Commercial · delivered" },
      badgeKind: "ok",
      summary: {
        pt: "Aplicação desktop comercial, feita sob demanda para um cliente, que centraliza a prospecção de leads: busca, captura automática de contatos públicos, gestão e exportação.",
        en: "Commercial desktop application built for a client that centralizes lead prospecting: search, automatic capture of public contacts, management and export."
      },
      highlights: {
        pt: [
          "Arquitetura em camadas: interface <b>React/TypeScript</b>, processo <b>Electron/Node.js</b> com navegador integrado, serviços <b>Python/FastAPI</b> e <b>PostgreSQL/Supabase</b>.",
          "Automações próprias para Google Maps, YouTube, Threads e X; os leads aparecem no painel enquanto a captura ainda está rodando.",
          "Base de leads unificada com busca, filtros por plataforma, temperatura e status, histórico de execuções e exportação <b>XLSX</b>.",
          "Autenticação, planos, cotas de uso e pagamento via <b>PIX</b> (Mercado Pago).",
          "Depuração entre camadas com logs, payloads e estados persistidos, para casos em que o serviço processava um lead e a tela não mostrava."
        ],
        en: [
          "Layered architecture: <b>React/TypeScript</b> UI, <b>Electron/Node.js</b> process with an embedded browser, <b>Python/FastAPI</b> services and <b>PostgreSQL/Supabase</b>.",
          "Custom automations for Google Maps, YouTube, Threads and X; leads show up in the panel while the capture is still running.",
          "Unified lead base with search, filters by platform, temperature and status, run history and <b>XLSX</b> export.",
          "Authentication, plans, usage quotas and <b>PIX</b> payments (Mercado Pago).",
          "Cross-layer debugging with logs, payloads and persisted state, for cases where the service processed a lead but the UI did not show it."
        ]
      },
      tech: ["Electron", "React", "TypeScript", "Vite", "Python", "FastAPI", "PostgreSQL", "Supabase", "Mercado Pago"],
      links: [],
      linkNote: { pt: "Código do cliente: repositório privado.", en: "Client code: private repository." },
      aiNote: false
    },
    {
      id: "vitriniz",
      folder: "produtos",
      title: "VitriniZ",
      period: { pt: "SaaS · marketplace", en: "SaaS · marketplace" },
      badge: { pt: "Em produção", en: "Live" },
      badgeKind: "ok",
      summary: {
        pt: "Marketplace de comércio local organizado por cidade. Cada lojista ganha uma vitrine própria e o cliente fecha a compra direto pelo WhatsApp.",
        en: "Local-commerce marketplace organized by city. Each store gets its own storefront and the customer closes the purchase directly on WhatsApp."
      },
      highlights: {
        pt: [
          "Três experiências no mesmo produto: vitrine pública, <b>dashboard do lojista</b> e <b>painel administrativo</b>.",
          "Carrinho sem login, <b>separado por loja</b>, com opções (tamanho, cor); o pedido é modelado em <code>orders</code>/<code>order_items</code> e enviado ao WhatsApp da loja.",
          "Catálogo organizado por cidade, com categorias, subcategorias e público (feminino, masculino, unissex).",
          "Assinaturas com <b>Mercado Pago</b>: preapproval, webhooks, sincronização e reconciliação; o cancelamento mantém o acesso até o fim do período pago.",
          "Políticas de acesso (<b>RLS</b>) no Supabase separando os dados de cada loja."
        ],
        en: [
          "Three experiences in one product: public storefront, <b>merchant dashboard</b> and <b>admin panel</b>.",
          "No-login cart <b>scoped per store</b>, with options (size, color); orders are modeled in <code>orders</code>/<code>order_items</code> and sent to the store's WhatsApp.",
          "City-based catalog with categories, subcategories and audience (women, men, unisex).",
          "<b>Mercado Pago</b> subscriptions: preapproval, webhooks, sync and reconciliation; cancelling keeps access until the paid period ends.",
          "Supabase access policies (<b>RLS</b>) isolating each store's data."
        ]
      },
      tech: ["React", "TypeScript", "Supabase", "PostgreSQL", "Mercado Pago", "Webhooks", "Vercel"],
      links: [
        { label: { pt: "Abrir o site", en: "Open the site" }, url: "https://www.vitriniz.com.br/" },
        { label: { pt: "Ver código no GitHub", en: "View code on GitHub" }, url: "https://github.com/ExpeditoZ/vitriniz" }
      ],
      aiNote: false
    },
    {
      id: "smary",
      folder: "produtos",
      title: "Smary",
      period: { pt: "EdTech", en: "EdTech" },
      badge: { pt: "Em desenvolvimento", en: "In progress" },
      badgeKind: "wip",
      summary: {
        pt: "Plataforma web educacional para escolas e secretarias de educação, organizada em módulos. Aqui está o destaque técnico: o motor que gera a grade de horários.",
        en: "Education web platform for schools and education departments, organized in modules. The technical highlight shown here is the engine that builds the school timetable."
      },
      highlights: {
        pt: [
          "Site único e responsivo, usado no celular e no computador, com módulos de grade de horários, avaliações, banco de questões e correção de gabaritos.",
          "Gerador de grade em <b>Python</b> com <b>Google OR-Tools (CP-SAT)</b>: regras obrigatórias (professor em uma turma por vez, carga semanal, disponibilidade) separadas de preferências (turno, aulas em par, menos janelas).",
          "Em cenário de teste, alocou <b>430 de 430 aulas</b> para 14 turmas e 21 professores.",
          "Pensado para não travar: entrega a melhor grade possível e explica nos avisos o que não coube e quais cadastros ajustar.",
          "Interface que transforma cadastros visuais (matrizes de disponibilidade, janelas de aula) nas restrições do modelo matemático."
        ],
        en: [
          "A single responsive site, used on phones and computers, with modules for timetables, assessments, a question bank and answer-sheet grading.",
          "Timetable generator in <b>Python</b> with <b>Google OR-Tools (CP-SAT)</b>: hard rules (a teacher in one class at a time, weekly load, availability) kept apart from preferences (shift, paired lessons, fewer gaps).",
          "In a test scenario it placed <b>430 of 430 lessons</b> for 14 classes and 21 teachers.",
          "Designed not to get stuck: it returns the best timetable it can and explains in warnings what did not fit and which records to adjust.",
          "UI that turns visual inputs (availability grids, lesson windows) into constraints of the math model."
        ]
      },
      tech: ["React", "TypeScript", "Python", "OR-Tools", "CP-SAT", "JSON"],
      links: [],
      linkNote: { pt: "Projeto em desenvolvimento: código ainda não público.", en: "Work in progress: code not public yet." },
      aiNote: true
    },
    {
      id: "farmacia-progresso",
      folder: "projetos",
      title: "Farmácia Progresso",
      period: { pt: "Vitrine digital", en: "Digital storefront" },
      summary: {
        pt: "Vitrine digital para uma farmácia física: o cliente encontra o produto, monta o carrinho e finaliza o pedido pelo WhatsApp.",
        en: "Digital storefront for a brick-and-mortar pharmacy: customers find products, fill a cart and place the order on WhatsApp."
      },
      highlights: {
        pt: [
          "Loja pública e painel administrativo no <b>mesmo app</b>, com um login só (<b>Supabase Auth</b>) e papéis <code>customer</code>/<code>admin</code>.",
          "Produtos com estados independentes (<code>active</code>, <code>is_in_stock</code>, <code>is_featured</code>), preços em centavos e promoções com início e fim.",
          "Checkout com entrega ou retirada e forma de pagamento, gerando uma mensagem limpa para o WhatsApp, sem coletar dados de cartão.",
          "Interface pensada primeiro para o celular, com navegação inferior fixa; deploy na <b>Cloudflare</b> com fallback de SPA."
        ],
        en: [
          "Public store and admin panel in the <b>same app</b>, with a single login (<b>Supabase Auth</b>) and <code>customer</code>/<code>admin</code> roles.",
          "Products with independent states (<code>active</code>, <code>is_in_stock</code>, <code>is_featured</code>), prices in cents and time-boxed promotions.",
          "Checkout with delivery or pickup and payment method, producing a clean WhatsApp message without collecting card data.",
          "Mobile-first UI with a fixed bottom navigation; deployed on <b>Cloudflare</b> with an SPA fallback."
        ]
      },
      tech: ["React", "TypeScript", "Vite", "Supabase", "PostgreSQL", "Cloudflare"],
      links: [],
      aiNote: false
    },
    {
      id: "agente-ia",
      folder: "projetos",
      title: { pt: "Agente de recomendações locais com IA", en: "Local recommendations AI agent" },
      period: { pt: "IA generativa", en: "Generative AI" },
      summary: {
        pt: "Agente que entende pedidos em linguagem natural, decide quando buscar dados externos e monta a resposta com informações atualizadas.",
        en: "Agent that understands natural-language requests, decides when to fetch external data and builds the answer with up-to-date information."
      },
      highlights: {
        pt: [
          "<b>Tool calling</b> com OpenAI, <b>LangChain</b> e <b>LangGraph</b>, consultando SerpApi e Google Maps.",
          "Fluxo orquestrado no <b>n8n</b> e ligado à interface web por webhook.",
          "Logs por etapa para separar falhas do modelo, da API externa, da transformação de dados e do workflow.",
          "Cache de consultas para evitar chamadas repetidas, equilibrando qualidade, tempo de resposta e custo."
        ],
        en: [
          "<b>Tool calling</b> with OpenAI, <b>LangChain</b> and <b>LangGraph</b>, querying SerpApi and Google Maps.",
          "Flow orchestrated in <b>n8n</b> and connected to the web UI through a webhook.",
          "Per-step logs to tell apart failures in the model, the external API, data transformation and the workflow.",
          "Query cache to avoid repeated calls, balancing answer quality, latency and cost."
        ]
      },
      tech: ["OpenAI", "LangChain", "LangGraph", "n8n", "SerpApi", "Webhooks"],
      links: [],
      aiNote: false
    },
    {
      id: "compraki",
      folder: "projetos",
      title: "Compraki",
      period: { pt: "Full stack Angular", en: "Angular full stack" },
      summary: {
        pt: "Aplicação full stack para mercados locais, com catálogo, carrinho e pedidos.",
        en: "Full-stack application for local grocery stores, with catalog, cart and orders."
      },
      highlights: {
        pt: [
          "Front-end em <b>Angular</b> e <b>RxJS</b>: componentes, rotas, serviços, formulários com validação e estados assíncronos.",
          "API REST em <b>FastAPI</b> com autenticação, perfis de acesso, catálogo, carrinho e pedidos sobre <b>PostgreSQL</b>.",
          "Front-end, back-end e banco rodando em contêineres com <b>Docker Compose</b>."
        ],
        en: [
          "<b>Angular</b> and <b>RxJS</b> front end: components, routes, services, validated forms and async states.",
          "<b>FastAPI</b> REST API with authentication, access roles, catalog, cart and orders on <b>PostgreSQL</b>.",
          "Front end, back end and database running in containers with <b>Docker Compose</b>."
        ]
      },
      tech: ["Angular", "TypeScript", "RxJS", "FastAPI", "PostgreSQL", "Docker"],
      links: [],
      aiNote: false
    },
    {
      id: "psiclinica",
      folder: "projetos",
      title: "PsiClínica",
      period: { pt: "MVP", en: "MVP" },
      summary: {
        pt: "MVP de gestão para clínica de psicologia: login, painel, pacientes, agenda e financeiro num só produto.",
        en: "Management MVP for a psychology clinic: login, dashboard, patients, schedule and finances in one product."
      },
      highlights: {
        pt: [
          "Interface em <b>Next.js/React</b> integrada a uma API em <b>Django REST Framework</b> e <b>PostgreSQL</b>.",
          "Organização modular, separando front-end, API e banco para facilitar a inclusão de novos módulos.",
          "Testes de endpoints e fluxos com Postman/APIdog, incluindo entradas inválidas e retestes."
        ],
        en: [
          "<b>Next.js/React</b> UI integrated with a <b>Django REST Framework</b> API and <b>PostgreSQL</b>.",
          "Modular structure separating front end, API and database so new modules are easy to add.",
          "Endpoint and flow testing with Postman/APIdog, including invalid inputs and retests."
        ]
      },
      tech: ["Next.js", "React", "Django REST", "PostgreSQL", "Redis"],
      links: [],
      aiNote: false
    }
  ],

  skills: [
    {
      group: { pt: "Front-end", en: "Front end" },
      items: ["React", "TypeScript", "JavaScript", "Next.js", "Angular", "RxJS", "Vite", "Tailwind CSS", "HTML/CSS"]
    },
    {
      group: { pt: "Back-end e APIs", en: "Back end & APIs" },
      items: ["Python", "FastAPI", "Django REST", "Flask", "Node.js", "Fastify", "APIs REST", "Webhooks"]
    },
    {
      group: { pt: "Banco de dados", en: "Databases" },
      items: ["PostgreSQL", "SQL", "Supabase", "RLS", "Redis"]
    },
    {
      group: { pt: "Desktop e automação", en: "Desktop & automation" },
      items: ["Electron", { pt: "Automação de navegador", en: "Browser automation" }, "n8n", "XLSX"]
    },
    {
      group: { pt: "IA e otimização", en: "AI & optimization" },
      items: ["OpenAI API", "LangChain", "LangGraph", "Tool calling", "OR-Tools / CP-SAT"]
    },
    {
      group: { pt: "Dados e visão computacional", en: "Data & computer vision" },
      items: ["Pandas", "NumPy", "OpenCV", "Matplotlib", "Jupyter"]
    },
    {
      group: { pt: "Qualidade e entrega", en: "Quality & delivery" },
      items: ["Git", "GitHub", "Pull requests", "Docker", "Docker Compose", "Pytest", "Postman", "CI", "Vercel", "Cloudflare"]
    },
    {
      group: { pt: "IA no dia a dia de desenvolvimento", en: "AI in my dev workflow" },
      items: ["Claude Code", "ChatGPT", "GitHub Copilot", "Gemini"]
    },
    {
      group: { pt: "Estudando / fundamentos", en: "Learning / fundamentals" },
      items: [{ pt: "Java (POO)", en: "Java (OOP)" }, "Spring Boot", "Playwright", { pt: "RAG e embeddings", en: "RAG & embeddings" }],
      muted: true
    }
  ],

  resume: {
    file: "cv/curriculo-expedito-farias.pdf",
    fileName: "curriculo-expedito-farias.pdf",
    size: "81 KB",
    pages: 2,
    language: { pt: "Português", en: "Portuguese" }
  }
};
