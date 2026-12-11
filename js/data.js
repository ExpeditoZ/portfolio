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
      pt: "Desenvolvedor Full Stack Júnior, do banco de dados à interface. No back-end, trabalho com <b>Python (FastAPI, Django)</b>, <b>Node.js/Fastify</b> e APIs REST; em dados, com <b>PostgreSQL, SQL, DuckDB e pipelines de dados</b>; no front-end, com <b>React e TypeScript</b>. Entreguei o <b>ProspectFlow</b>, aplicação desktop comercial feita para um cliente, com serviços em FastAPI, automações de coleta e PostgreSQL/Supabase. No GitHub mantenho projetos abertos com testes automatizados e deploy contínuo, entre eles um <b>pipeline de dados</b> que coleta indicadores do Banco Central e do IBGE todo dia, valida a qualidade e publica as tabelas, e uma busca semântica com IA que roda no navegador. Hoje sou estagiário de desenvolvimento na <b>Meridas AI</b>, numa plataforma SaaS com Node.js/Fastify e PostgreSQL, e tutor de Python na <b>Kodland</b>.",
      en: "Junior Full Stack Developer, from the database to the interface. On the back end I work with <b>Python (FastAPI, Django)</b>, <b>Node.js/Fastify</b> and REST APIs; with data, <b>PostgreSQL, SQL, DuckDB and data pipelines</b>; on the front end, <b>React and TypeScript</b>. I delivered <b>ProspectFlow</b>, a commercial desktop application built for a client, with FastAPI services, data-collection automations and PostgreSQL/Supabase. On GitHub I keep open-source projects with automated tests and continuous deployment, including a <b>data pipeline</b> that collects Brazilian Central Bank and IBGE indicators every day, validates their quality and publishes the tables, and a semantic AI search that runs in the browser. Today I am a software development intern at <b>Meridas AI</b>, working on a SaaS platform with Node.js/Fastify and PostgreSQL, and a Python tutor at <b>Kodland</b>."
    },
    tags: {
      pt: ["Full Stack", "Back-end", "Dados", "SaaS", "Automação", "IA aplicada", "EdTech"],
      en: ["Full Stack", "Back end", "Data", "SaaS", "Automation", "Applied AI", "EdTech"]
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
    { id: "demos", label: { pt: "Projetos com demo online", en: "Projects with live demo" } }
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
      links: [
        { label: { pt: "Ver demonstração em vídeo (LinkedIn)", en: "Watch the video demo (LinkedIn)" }, url: "https://lnkd.in/p/ejztJBSE" }
      ],
      linkNote: { pt: "Aplicativo desktop, sem página web. O código é do cliente e fica em repositório privado; a publicação no LinkedIn explica o projeto e mostra o app funcionando.", en: "Desktop app, no web page. The code belongs to the client and lives in a private repository; the LinkedIn post explains the project and shows the app running." },
      aiNote: false
    },
    {
      id: "busca-pdf",
      folder: "demos",
      title: { pt: "Busca Inteligente em PDFs", en: "Smart PDF Search" },
      period: { pt: "IA no navegador · RAG", en: "In-browser AI · RAG" },
      badge: { pt: "Demo online", en: "Live demo" },
      badgeKind: "ok",
      summary: {
        pt: "Pergunte em português e encontre o trecho certo nos seus PDFs. A IA roda 100% no navegador: sem servidor, sem custo e sem enviar nenhum arquivo.",
        en: "Ask in plain language and find the right passage in your PDFs. The AI runs 100% in the browser: no server, no cost, and no file ever leaves your computer."
      },
      highlights: {
        pt: [
          "<b>Busca semântica</b> com o modelo <b>multilingual-e5-small</b> (Transformers.js + WebAssembly) rodando num <b>Web Worker</b>: “quantas faltas posso ter?” encontra o trecho sobre frequência mínima, mesmo sem a palavra “faltas”.",
          "<b>Busca híbrida</b>: vetores (similaridade de cosseno) + <b>BM25</b> implementado do zero, unidos por <b>Reciprocal Rank Fusion</b> ponderado.",
          "Leitura de PDFs com <b>PDF.js</b>: limpeza de rodapés e hifenização, divisão em trechos com sobreposição e pré-visualização da página encontrada.",
          "PDFs, trechos e vetores salvos no <b>IndexedDB</b>: nada é reprocessado e nada sai do computador do usuário.",
          "21 testes unitários (Vitest) e deploy automático no GitHub Pages pelo <b>GitHub Actions</b>.",
          "<b>Desafio que resolvi:</b> o primeiro ranking punha um trecho menos relevante em primeiro lugar. Dei mais peso ao sentido na fusão dos rankings (1 contra 0,6) e troquei o limite fixo de similaridade por um <b>corte relativo ao melhor resultado</b>, porque modelos de embedding dão notas parecidas até para textos sem relação."
        ],
        en: [
          "<b>Semantic search</b> with the <b>multilingual-e5-small</b> model (Transformers.js + WebAssembly) running in a <b>Web Worker</b>: a question about absences finds the minimum-attendance rule even without the same words.",
          "<b>Hybrid search</b>: vectors (cosine similarity) + a from-scratch <b>BM25</b>, merged with weighted <b>Reciprocal Rank Fusion</b>.",
          "PDF parsing with <b>PDF.js</b>: footer and hyphenation cleanup, overlapping chunks and a preview of the matching page.",
          "PDFs, chunks and vectors stored in <b>IndexedDB</b>: nothing is reprocessed and nothing leaves the user's computer.",
          "21 unit tests (Vitest) and automatic deploy to GitHub Pages with <b>GitHub Actions</b>.",
          "<b>Challenge I solved:</b> the first ranking put a less relevant passage on top. I gave meaning more weight in the rank fusion (1 vs 0.6) and replaced a fixed similarity threshold with a <b>cutoff relative to the best result</b>, because embedding models give similar scores even to unrelated text."
        ]
      },
      tech: ["React", "TypeScript", "Vite", "Transformers.js", "PDF.js", "IndexedDB", "Vitest", "GitHub Actions"],
      links: [
        { label: { pt: "Abrir a demo", en: "Open the demo" }, url: "https://expeditoz.github.io/busca-pdf/" },
        { label: { pt: "Ver código no GitHub", en: "View code on GitHub" }, url: "https://github.com/ExpeditoZ/busca-pdf" }
      ],
      aiNote: true
    },
    {
      id: "balcao",
      folder: "demos",
      title: { pt: "Balcão — pedidos offline", en: "Balcão — offline orders" },
      period: { pt: "PWA · local-first", en: "PWA · local-first" },
      badge: { pt: "Demo online", en: "Live demo" },
      badgeKind: "ok",
      summary: {
        pt: "App de catálogo, pedidos e estoque para pequenos lojistas. Funciona sem internet, instala no celular e envia pedidos pelo WhatsApp, sem servidor.",
        en: "Catalog, orders and stock app for small shops. Works offline, installs on the phone and sends orders through WhatsApp, with no server."
      },
      highlights: {
        pt: [
          "<b>Local-first</b>: banco no próprio aparelho com <b>IndexedDB (Dexie)</b> e telas reativas com <code>useLiveQuery</code>; funciona offline graças a um <b>service worker</b> escrito à mão (PWA instalável).",
          "Pedido em <b>transação</b>: valida e baixa o estoque e gera o número sequencial “tudo ou nada”; cancelar devolve o estoque.",
          "<b>Vitrine por link sem backend</b>: o catálogo é compactado (<code>CompressionStream</code>) e vai dentro da URL; o cliente monta o pedido e ele chega pronto no WhatsApp da loja.",
          "Painel com vendas do dia e da semana, ticket médio, mais vendidos e alerta de estoque; troco, entrega, comprovante para impressão e backup em JSON.",
          "<b>29 testes</b> unitários e de banco (Vitest) e <b>12 execuções de ponta a ponta</b> com <b>Playwright</b> em desktop e celular, incluindo uso sem internet; deploy só com testes verdes.",
          "<b>Desafio que resolvi:</b> as telas reagem sozinhas a mudanças no banco e chegavam a mostrar dados pela metade. Agrupei as gravações em <b>transações do IndexedDB</b> (tudo ou nada), o que também garante que o estoque nunca fique negativo. O modo offline foi validado num Chromium real com a rede desligada pelo Playwright."
        ],
        en: [
          "<b>Local-first</b>: on-device database with <b>IndexedDB (Dexie)</b> and reactive screens via <code>useLiveQuery</code>; works offline through a hand-written <b>service worker</b> (installable PWA).",
          "Orders in a <b>transaction</b>: stock check, stock decrement and sequential numbering are all-or-nothing; cancelling restores stock.",
          "<b>Shareable storefront with no backend</b>: the catalog is compressed (<code>CompressionStream</code>) into the URL; customers build the order and it arrives ready on the shop's WhatsApp.",
          "Dashboard with daily and weekly sales, average ticket, best sellers and low-stock alerts; change calculation, delivery, printable receipt and JSON backup.",
          "<b>29 unit and database tests</b> (Vitest) and <b>12 end-to-end runs</b> with <b>Playwright</b> on desktop and mobile, including offline use; deploys only when tests pass.",
          "<b>Challenge I solved:</b> screens react to database changes on their own and could show half-written data. I grouped writes into <b>IndexedDB transactions</b> (all or nothing), which also guarantees stock never goes negative. Offline mode was validated in a real Chromium with the network cut by Playwright."
        ]
      },
      tech: ["React", "TypeScript", "PWA", "Service Worker", "IndexedDB", "Dexie", "Vitest", "Playwright", "GitHub Actions"],
      links: [
        { label: { pt: "Abrir a demo", en: "Open the demo" }, url: "https://expeditoz.github.io/pedidos-offline/" },
        { label: { pt: "Ver código no GitHub", en: "View code on GitHub" }, url: "https://github.com/ExpeditoZ/pedidos-offline" }
      ],
      aiNote: true
    },
    {
      id: "extrato-claro",
      folder: "demos",
      title: { pt: "Extrato Claro — finanças pessoais", en: "Extrato Claro — personal finance" },
      period: { pt: "Dados + classificação", en: "Data + classification" },
      badge: { pt: "Demo online", en: "Live demo" },
      badgeKind: "ok",
      summary: {
        pt: "Importa o extrato do banco (OFX ou CSV), categoriza os gastos sozinho e mostra para onde vai o dinheiro. Tudo no navegador: o extrato não sai do computador.",
        en: "Imports bank statements (OFX or CSV), categorizes spending automatically and shows where the money goes. Everything runs in the browser: the statement never leaves the computer."
      },
      highlights: {
        pt: [
          "<b>Parsers próprios de OFX e CSV</b>: detecta separador, cabeçalho, colunas e formatos brasileiros de data e valor (Nubank, Inter, débito/crédito separados); <b>ids estáveis</b> permitem reimportar sem duplicar.",
          "Categorização em camadas: regras do usuário, memória das correções, 94 regras prontas para o comércio brasileiro e um <b>classificador Naive Bayes escrito do zero</b> que aprende com as correções e mostra a confiança.",
          "Corrigir uma categoria pode virar <b>regra</b> aplicada às transações parecidas; correções manuais nunca são sobrescritas.",
          "Painel com gastos por categoria, entradas × saídas de 6 meses, <b>detecção de gastos recorrentes</b> (assinaturas e contas fixas) e orçamento por categoria; gráficos acessíveis com tabela alternativa e tema escuro.",
          "<b>55 testes</b> unitários e de banco (Vitest) e <b>10 execuções de ponta a ponta</b> com <b>Playwright</b> em desktop e celular; deploy só com testes verdes.",
          "<b>Desafio que resolvi:</b> o pagamento da fatura do cartão contava os gastos duas vezes (as compras já vêm na fatura), e uma correção de categoria não valia para a mesma loja em outros meses. Tratei pagamento de fatura como <b>transferência</b> e criei uma <b>memória por estabelecimento</b> com prioridade sobre o classificador."
        ],
        en: [
          "<b>Hand-written OFX and CSV parsers</b>: detect delimiter, header, columns and Brazilian date and amount formats (Nubank, Inter, split debit/credit columns); <b>stable ids</b> make re-imports duplicate-free.",
          "Layered categorization: user rules, memory of past corrections, 94 built-in rules for Brazilian merchants and a <b>Naive Bayes classifier written from scratch</b> that learns from corrections and shows its confidence.",
          "A correction can become a <b>rule</b> applied to similar transactions; manual corrections are never overwritten.",
          "Dashboard with spending by category, 6-month income vs. expenses, <b>recurring expense detection</b> (subscriptions and fixed bills) and per-category budgets; accessible charts with a table view and dark theme.",
          "<b>55 unit and database tests</b> (Vitest) and <b>10 end-to-end runs</b> with <b>Playwright</b> on desktop and mobile; deploys only when tests pass.",
          "<b>Challenge I solved:</b> paying the credit-card bill counted spending twice (purchases already come in the card statement), and a category fix did not carry over to the same store in other months. I treated bill payments as <b>transfers</b> and added a <b>per-merchant memory</b> that takes priority over the classifier."
        ]
      },
      tech: ["React", "TypeScript", "IndexedDB", "Dexie", "Naive Bayes", "OFX/CSV", "Vitest", "Playwright", "GitHub Actions"],
      links: [
        { label: { pt: "Abrir a demo", en: "Open the demo" }, url: "https://expeditoz.github.io/financas/" },
        { label: { pt: "Ver código no GitHub", en: "View code on GitHub" }, url: "https://github.com/ExpeditoZ/financas" }
      ],
      aiNote: true
    },
    {
      id: "brasil-kit",
      folder: "demos",
      title: { pt: "brasil-kit — biblioteca TypeScript", en: "brasil-kit — TypeScript library" },
      period: { pt: "Biblioteca · zero dependências", en: "Library · zero dependencies" },
      badge: { pt: "Docs interativas", en: "Interactive docs" },
      badgeKind: "ok",
      summary: {
        pt: "Utilitários brasileiros sem dependências: CPF, CNPJ alfanumérico, CEP, telefone, PIX copia-e-cola com QR Code, boleto e valor por extenso, com site de documentação interativo.",
        en: "Brazilian utilities with zero dependencies: CPF, alphanumeric CNPJ, postal code, phone, PIX copy-and-paste with QR Code, bank slips and amounts in words, with an interactive docs site."
      },
      highlights: {
        pt: [
          "<b>Gerador de QR Code escrito do zero</b> (ISO/IEC 18004): versões 1 a 40, quatro níveis de correção com <b>Reed-Solomon</b> e escolha de máscara por penalidade; os testes conferem cada código com um leitor independente.",
          "<b>PIX copia-e-cola</b> no padrão EMV do Banco Central, com <b>CRC16</b>: gera e lê códigos; testado com o exemplo oficial do manual do BR Code.",
          "Já suporta o <b>CNPJ alfanumérico</b> emitido pela Receita desde julho de 2026, além de CPF, CEP (com ViaCEP), telefone com DDDs da Anatel e boletos (módulos 10/11 e o recomeço do fator de vencimento em 2025).",
          "Distribuída sem custo: instalação pelo GitHub (<code>npm install github:ExpeditoZ/brasil-kit</code>, com tipos) ou import direto no navegador do <code>brasil-kit.js</code> servido pelo GitHub Pages.",
          "<b>65 testes</b> unitários (Vitest) e <b>10 execuções de ponta a ponta</b> com <b>Playwright</b> em desktop e celular; deploy só com testes verdes.",
          "<b>Desafio que resolvi:</b> o fator de vencimento dos boletos chegou a 9999 em 2025 e recomeçou em 1000, então um mesmo fator tem duas datas possíveis. A biblioteca escolhe a <b>data mais próxima de uma referência</b>. Também cobri telefones digitados com zero e código de operadora."
        ],
        en: [
          "<b>QR Code encoder written from scratch</b> (ISO/IEC 18004): versions 1–40, four error-correction levels with <b>Reed-Solomon</b> and penalty-based mask selection; tests check every code with an independent decoder.",
          "<b>PIX copy-and-paste</b> following the Central Bank's EMV standard with <b>CRC16</b>: generates and parses codes; tested against the official BR Code manual example.",
          "Supports the <b>alphanumeric CNPJ</b> issued since July 2026, plus CPF, postal code (with ViaCEP), phone numbers with Anatel area codes and bank slips (mod 10/11 and the 2025 due-date factor reset).",
          "Zero-cost distribution: install from GitHub (<code>npm install github:ExpeditoZ/brasil-kit</code>, with types) or import <code>brasil-kit.js</code> straight from GitHub Pages in the browser.",
          "<b>65 unit tests</b> (Vitest) and <b>10 end-to-end runs</b> with <b>Playwright</b> on desktop and mobile; deploys only when tests pass.",
          "<b>Challenge I solved:</b> the bank-slip due-date factor reached 9999 in 2025 and restarted at 1000, so one factor maps to two possible dates. The library picks the <b>date closest to a reference</b>. I also handled phone numbers typed with a leading zero and carrier code."
        ]
      },
      tech: ["TypeScript", "Zero dependências", "QR Code", "Reed-Solomon", "PIX / BR Code", "React", "Vitest", "Playwright", "GitHub Actions"],
      links: [
        { label: { pt: "Abrir a documentação", en: "Open the docs" }, url: "https://expeditoz.github.io/brasil-kit/" },
        { label: { pt: "Ver código no GitHub", en: "View code on GitHub" }, url: "https://github.com/ExpeditoZ/brasil-kit" }
      ],
      aiNote: true
    },
    {
      id: "painel-economico",
      folder: "demos",
      title: { pt: "Painel econômico — pipeline de dados", en: "Brazil economic dashboard — data pipeline" },
      period: { pt: "Engenharia de dados · atualiza todo dia", en: "Data engineering · updates daily" },
      badge: { pt: "Dados ao vivo", en: "Live data" },
      badgeKind: "ok",
      summary: {
        pt: "Pipeline de dados aberto que coleta todo dia Selic, IPCA, dólar e desemprego nas APIs do Banco Central e do IBGE, organiza em camadas bronze, silver e gold, valida a qualidade e publica um painel onde dá para consultar os dados com SQL no navegador.",
        en: "Open data pipeline that collects Brazil's Selic rate, inflation (IPCA), USD/BRL and unemployment every day from the Central Bank and IBGE APIs, organizes them into bronze, silver and gold layers, validates quality and publishes a dashboard where the data can be queried with SQL in the browser."
      },
      highlights: {
        pt: [
          "<b>Pipeline em Python</b> agendado no <b>GitHub Actions</b>: carga incremental com sobreposição para pegar correções da fonte, novas tentativas em falhas temporárias e respeito ao limite de 10 anos por consulta da API do Banco Central.",
          "<b>Arquitetura medalhão</b> com <b>DuckDB</b> e <b>Parquet</b>: bronze guarda a resposta original, silver é tipada e sem duplicatas, gold traz tabelas diária e mensal com IPCA indexado e juro real. Reprocessável e idempotente.",
          "<b>36 verificações de qualidade</b>, incluindo reconciliar o IPCA 12 meses oficial com o acumulado calculado do mensal; se alguma falhar, nada é gravado nem publicado.",
          "Consumo sem servidor: site em React no GitHub Pages com gráficos, correção de valores pelo IPCA e <b>console SQL com DuckDB-WASM</b> lendo os Parquet direto do site.",
          "<b>18 testes</b> do pipeline (pytest, com fontes falsas que imitam as APIs) e <b>testes de ponta a ponta</b> com Playwright em desktop e celular; README com o desenho da arquitetura.",
          "<b>Desafio que resolvi:</b> os testes passavam no Windows e falhavam no Linux do CI. Duas coletas no mesmo segundo empatavam e a deduplicação podia manter o valor antigo; usei a <b>posição no bronze como desempate</b>. Também reduzi a reconstrução da silver de <b>17 s para 1 s</b> trocando inserção linha a linha por inserção em bloco."
        ],
        en: [
          "<b>Python pipeline</b> scheduled on <b>GitHub Actions</b>: incremental loads with an overlap window to pick up source corrections, retries on transient failures, and the Central Bank API's 10-year-per-request limit respected.",
          "<b>Medallion architecture</b> with <b>DuckDB</b> and <b>Parquet</b>: bronze keeps the raw response, silver is typed and deduplicated, gold has daily and monthly tables with an IPCA index and real interest rate. Reprocessable and idempotent.",
          "<b>36 data-quality checks</b>, including reconciling the official 12-month IPCA with the value accumulated from monthly data; if any check fails, nothing is saved or published.",
          "Serverless consumption: React site on GitHub Pages with charts, inflation adjustment of amounts and a <b>SQL console with DuckDB-WASM</b> reading the Parquet files straight from the site.",
          "<b>18 pipeline tests</b> (pytest, with fake sources that mimic the APIs) and <b>end-to-end tests</b> with Playwright on desktop and mobile; README with the architecture diagram.",
          "<b>Challenge I solved:</b> tests passed on Windows and failed on the Linux CI. Two loads in the same second tied and deduplication could keep the old value; I used the <b>position in the bronze layer as a tiebreaker</b>. I also cut the silver rebuild from <b>17 s to 1 s</b> by replacing row-by-row inserts with a bulk insert."
        ]
      },
      tech: ["Python", "DuckDB", "Parquet", "SQL", "GitHub Actions", "pytest", "React", "TypeScript", "DuckDB-WASM", "Playwright"],
      links: [
        { label: { pt: "Abrir o painel", en: "Open the dashboard" }, url: "https://expeditoz.github.io/painel-economico/" },
        { label: { pt: "Ver código no GitHub", en: "View code on GitHub" }, url: "https://github.com/ExpeditoZ/painel-economico" }
      ],
      aiNote: true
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
    file: "cv/curriculo-expedito-farias.pdf?v=20261211b",
    fileName: "curriculo-expedito-farias.pdf",
    size: "100 KB",
    pages: 2,
    language: { pt: "Português", en: "Portuguese" }
  }
};
