export type Language = "es" | "en";

export interface ExperienceEntry {
  role: string;
  company: string;
  url?: string;
  location?: string;
  period: string;
  bullets: readonly string[];
}

export interface ProjectEntry {
  name: string;
  url: string;
  description: string;
  tech: readonly string[];
}

export interface EducationEntry {
  degree: string;
  school: string;
  period: string;
  detail: string;
}

export const experience: readonly ExperienceEntry[] = [
  {
    role: "CTO",
    company: "tumercado",
    url: "https://tumercadoapp.com",
    period: "Present",
    bullets: [
      "I lead engineering for Damiano Bazar’s resale platform, which lets sellers launch a branded online store, choose products from live inventory, and set their own prices without buying stock upfront.",
      "Sellers collect payments through Mercado Pago and track orders, margins, and shipments in their dashboard. Damiano Bazar prepares orders and ships them through Correo Argentino.",
      "The platform includes an MCP integration that lets sellers query sales, revenue, and average order value from an AI assistant.",
    ],
  },
  {
    role: "Product Engineer",
    company: "",
    location: "Chacarita, CABA, Argentina",
    period: "Oct 2026 — Present",
    bullets: [
      "I build the product end to end: from idea to code and into production.",
      "I talk to clients and users to validate what to build and what to skip.",
      "I test the software and measure whether it gains traction to decide how to iterate.",
    ],
  },
  {
    role: "Software Developer",
    company: "Damiano Bazar Argentina — Freelance",
    period: "May 2026 — Sep 2026",
    bullets: [
      "Defined the platform architecture to enable online sales, integrating Mercado Pago (payments), Contabilium (ERP), Cron Jobs, ARCA (electronic invoicing) and Correo Argentino (shipping).",
      "Built a reseller system that sells from the client's physical stock, integrated with Tiendanube and Mercado Libre.",
    ],
  },
  {
    role: "Software Developer",
    company: "PuraHome Argentina — Freelance",
    period: "Dec 2025 — May 2026",
    bullets: [
      "Designed a high-availability full-stack platform processing 15,000+ daily requests for sales and inventory.",
      "Built an internal ERP for order management with sales analytics and E2E + unit tests (Vitest, Playwright, Pytest).",
    ],
  },
  {
    role: "Software Developer",
    company: "South Neumaticos Argentina — Freelance",
    period: "Mar 2025 — Mar 2026",
    bullets: [
      "Replaced Excel workflows with a centralized ERP supporting 20+ concurrent sales reps.",
      "Implemented pessimistic locking in PostgreSQL to eliminate race conditions on shared inventory during reservation peaks.",
    ],
  },
];

export const experienceEs: readonly ExperienceEntry[] = [
  {
    role: "CTO",
    company: "tumercado",
    url: "https://tumercadoapp.com",
    period: "Presente",
    bullets: [
      "Lidero el desarrollo de la plataforma de reventa de Damiano Bazar. Cada revendedor puede crear una tienda con su marca, elegir productos del stock disponible y fijar sus precios sin comprar mercadería por adelantado.",
      "Los revendedores cobran con Mercado Pago y siguen sus pedidos, márgenes y envíos desde el panel. Damiano Bazar prepara y despacha los pedidos mediante Correo Argentino.",
      "La plataforma incluye una integración MCP para consultar ventas, facturación y ticket promedio desde un asistente de IA.",
    ],
  },
  {
    role: "Product Engineer",
    company: "",
    location: "Chacarita, CABA, Argentina",
    period: "Oct 2026 — Presente",
    bullets: [
      "Construyo el producto de punta a punta: de la idea al código y a producción.",
      "Hablo con clientes y usuarios para validar qué construir y qué no.",
      "Pruebo el software y mido si tracciona para decidir cómo iterar.",
    ],
  },
  {
    role: "Desarrollador de software",
    company: "Damiano Bazar Argentina — Freelance",
    period: "May 2026 — Sep 2026",
    bullets: [
      "Definí la arquitectura de la plataforma para habilitar la venta por internet, integrando Mercado Pago (cobros), Contabilium (ERP), Cron Jobs, ARCA (facturación electrónica) y Correo Argentino (envíos).",
      "Desarrollé un sistema de revendedores que permite vender con el stock físico del cliente, en el propio sistema creas tu pagina web o la conectas con Mercado Libre.",
    ],
  },
  {
    role: "Desarrollador de software",
    company: "PuraHome Argentina — Freelance",
    period: "Dic 2025 — May 2026",
    bullets: [
      "Diseñé una plataforma full-stack de alta disponibilidad que procesa más de 15.000 peticiones diarias relacionadas con ventas e inventario.",
      "Desarrollé un sistema ERP interno para la gestión de pedidos, con análisis de ventas con test E2E y unitarios (Vitest, Playwright, Pytest).",
    ],
  },
  {
    role: "Desarrollador de software",
    company: "South Neumaticos Argentina — Freelance",
    period: "Mar 2025 — Mar 2026",
    bullets: [
      "Sustituí flujos de trabajo en Excel por un sistema ERP centralizado que da soporte a más de 20 representantes de ventas simultáneos.",
      "Implementé bloqueo pesimista en PostgreSQL para eliminar race conditions en el inventario compartido durante los picos de reservas.",
    ],
  },
];

export const currentProjects: readonly ProjectEntry[] = [
  {
    name: "Looped Inference Research",
    url: "https://github.com/francapaa/looped-inference-research",
    description:
      "I’m building a reproducible evaluation pipeline for Ouro-1.4B to test whether loop-wise contrastive decoding, KV-cache vector quantization, and adaptive early exit can reduce inference compute and memory while preserving output quality without retraining the model.",
    tech: ["Ouro-1.4B", "LoopCD", "LoopVQ", "Adaptive Early Exit"],
  },
  {
    name: "FactoryMark",
    url: "https://github.com/francapaa/factoryMark",
    description:
      "Agent for retail and online stores that researches competitors, detects opportunities (SWOT) and generates ready-to-publish marketing, with human approval.",
    tech: ["Next.js", "FastAPI", "PostgreSQL", "Jev", "LLMs"],
  },
  {
    name: "C++ Inference Server",
    url: "https://github.com/Francapaa/capaa-inference-sv",
    description:
      "A Transformer-based LLM inference engine from scratch in modern C++, with custom tensors, optimized matrix multiplication, attention, RoPE, KV Cache, scheduling, and an HTTP server.",
    tech: ["C++", "LLM Inference", "KV Cache", "RoPE", "Multithreading"],
  },
  {
    name: "rateyourproject.com",
    url: "https://github.com/francapaa/rateyourproject",
    description:
      "Platform that rates software project quality to tell if your projects are solid enough for job applications, via a hexagonal chart. Go backend that analyzes repos, rebuilds structure and detects languages, project patterns, best practices, test coverage, docs and architecture.",
    tech: ["Next.js", "TypeScript", "Go", "Gin", "PostgreSQL", "Gemini API"],
  },
];

export const currentProjectsEs: readonly ProjectEntry[] = [
  {
    name: "Looped Inference Research",
    url: "https://github.com/francapaa/looped-inference-research",
    description:
      "Estoy preparando una evaluación reproducible sobre Ouro-1.4B para medir si la decodificación contrastiva por iteración, la cuantización vectorial de la caché KV y la salida temprana adaptativa permiten reducir el cómputo y la memoria durante la inferencia sin perder calidad ni reentrenar el modelo.",
    tech: ["Ouro-1.4B", "LoopCD", "LoopVQ", "Adaptive Early Exit"],
  },
  {
    name: "FactoryMark",
    url: "https://github.com/francapaa/factoryMark",
    description:
      "Agente para comercios y comercios online que investiga a la competencia, detecta oportunidades (FODA) y genera el marketing listo para publicar, con aprobación humana.",
    tech: ["Next.js", "FastAPI", "PostgreSQL", "Jev", "LLMs"],
  },
  {
    name: "C++ Inference Server",
    url: "https://github.com/Francapaa/capaa-inference-sv",
    description:
      "Servidor de inferencia de Transformers desde cero en C++ moderno, con tensores propios, multiplicación matricial optimizada, atención, RoPE, KV Cache, scheduling y servidor HTTP.",
    tech: ["C++", "LLM Inference", "KV Cache", "Multi-Head Attention", "RoPE", "HTTP Server", "Multithreading"],
  },
  {
    name: "rateyourproject.com",
    url: "https://github.com/francapaa/rateyourproject",
    description:
      "Plataforma que evalúa la calidad de proyectos de software para determinar si son lo suficientemente sólidos para postulaciones laborales, mediante un gráfico hexagonal. Backend en Go que analiza repositorios, reconstruye su estructura e identifica lenguajes, patrones, mejores prácticas, cobertura de pruebas, documentación y arquitectura.",
    tech: ["Next.js", "TypeScript", "Go", "Gin", "PostgreSQL", "Gemini API"],
  },
];

export const education: readonly EducationEntry[] = [
  {
    degree: "Bachelor in Computer Science",
    school: "Universidad de Buenos Aires (UBA), Argentina",
    period: "2026 — Present",
    detail: "Licenciatura en Ciencias de la Computación.",
  },
  {
    degree: "University Technician in Programming — GPA: 8.5",
    school: "Universidad Tecnológica Nacional (UTN), Argentina",
    period: "2024 — 2026 (Graduated)",
    detail: "Tecnicatura Universitaria en Programación.",
  },
];

export const educationEs: readonly EducationEntry[] = [
  {
    degree: "Licenciatura en Ciencias de la Computación",
    school: "Universidad de Buenos Aires (UBA), Argentina",
    period: "2026 — Presente",
    detail: "Licenciatura en Ciencias de la computación.",
  },
  {
    degree: "Tecnicatura Universitaria en Programación — Promedio: 8.5",
    school: "Universidad Tecnológica Nacional (UTN), Argentina",
    period: "2024 — 2026 (Graduado)",
    detail: "Tecnicatura Universitaria en Programación.",
  },
];

export const skills = [
  "TypeScript",
  "Python",
  "C++",
  "Go",
  "Gin",
  "Next.js",
  "FastAPI",
  "LangGraph",
  "PostgreSQL",
  "AWS",
  "Vercel AI SDK",
  "Pytorch",
  "TensorFlow",
  "Vercel"
] as const;

export const about = {
  es: `Nací con una computadora abajo del brazo, toda mi vida estuve ligado a los juegos, tanto es así que desde chico uno de mis pasatiempos favoritos era crear servidores en Minecraft. Cuando tenía 15/16 años yo ya sabía lo que quería estudiar, la tecnología, software y primeras apariciones de IAs chatbots como ChatGPT, me llamaban la atención. Desde los 17 años, todos los días prendo la computadora para crear, arreglar, aprender o mejorar algo, lo veo como un hobby.

Desde los 18 años trabajo como desarrollador de software freelance, momento en el que crecí y maduré muchísimo profesionalmente porque me empecé a encargar y a entender todo lo que conlleva elevar requerimientos hasta mantener una aplicación todos los días.`,
  en: `I was born with a computer under my arm — gaming has been part of my life for as long as I can remember, so much so that as a kid one of my favorite hobbies was creating Minecraft servers. When I was 15/16 I already knew what I wanted to study: technology, software and the first wave of AI chatbots like ChatGPT fascinated me. Since I was 17, I turn on my computer every day to create, fix, learn or improve something — I see it as a hobby.

Since I was 18 I've worked as a freelance software engineer, a period where I grew and matured a lot professionally because I started to own everything from gathering requirements to maintaining an application every single day.`,
} as const;

export const services = {
  es: {
    title: "Servicios",
    intro:
      "",
    items: [
      {
        title: "Flujos de Trabajo Autónomos",
        desc: "Procesos que corren solos y solo te piden un ok cuando hace falta. Tú decides, el sistema ejecuta.",
      },
      {
        title: "Automatizaciones a Medida",
        desc: "Conecto tus herramientas para que los datos se muevan solos. Sin copiar/pegar, sin errores, sin esperar a nadie.",
      },
      {
        title: "Agentes de IA",
        desc: "Agentes que realmente hacen algo, realizan tareas, te potencian y te dejan concentrarte en lo realmente importante",
      },
      {
        title: "Software a Medida y Aplicaciones Web + Observabilidad Total",
        desc: "Entrego tu software a medida y aplicaciones web listas para usar, desplegados y con todo monitoreado. Ves dónde hacen click, dónde abandonan y qué usan más, para convertir más y no adivinar.",
      },
    ],
  },
  en: {
    title: "Services",
    intro:
      "I build autonomous workflows with human-in-the-loop: minimal human input, maximum continuity. I design, automate and ship what costs you time and customers today.",
    items: [
      {
        title: "Autonomous Workflows",
        desc: "Self-running processes that only need your sign-off when it matters. You decide, the system runs.",
      },
      {
        title: "AI Agents",
        desc: "I build agents who really do something, perform tasks, empower you and let you focus on what's really important ",
      },
      {
        title: "RAG Chatbots",
        desc: "Assistants grounded in your own knowledge, understanding context and conversation history.",
      },
      {
        title: "Custom Software & Web Apps + Full Observability",
        desc: "I ship your custom software and web apps ready to use, deployed and fully observed. See where users click, where they drop off and what they use most — to sell more, not guess.",
      },
    ],
  },
} as const;

export const copy = {
  es: {
    brand: "Francisco Caparruva",
    home: "Francisco Caparruva — Portfolio",
    role: "Software Engineer · AI Engineer",
    loading: "Cargando escena",
    nav: ["Sobre mí", "Experiencia", "Proyectos", "Servicios", "Contacto"],
    subtitle: "Product Engineer · 21 años · Ciencias de la Computación en la UBA",
    headline: ["Francisco", "Caparruva"],
    intro:
      "Desarrollador de software freelance desde los 18. Construyo plataformas, integraciones y productos con IA que funcionan en producción. Estoy dando mis primeros pasos en investigación en IA y preparando mis primeros papers, con foco en hacer más eficiente la inferencia de modelos de lenguaje.",
    cta: "Ver experiencia",
    secondary: "Ver proyectos",
    aboutTitle: "Sobre mí",
    skillsLabel: "Tecnologías",
    educationLabel: "Educación",
    expTitle: "Experiencia",
    expAccent: "",
    expIntro:
      "",
    details: "Ver detalles",
    hide: "Cerrar detalles",
    responsibilities: "Responsabilidades",
    currentLabel: "En desarrollo",
    servicesTitle: "Servicios",
    contactTitle: ["¿Tenés un proyecto", "en mente?"],
    contactIntro:
      "Escribime y conversamos sobre tu proyecto, una integración o lo que necesites automatizar.",
    contactCta: "Escribime",
    footer: "© 2026 Francisco Caparruva",
    footerTagline: "With love <3",
    top: "Volver arriba",
    pause: "Pausar animaciones",
    play: "Activar animaciones",
    menu: "Abrir navegación",
    close: "Cerrar",
    skip: "Ir al contenido",
    keyboard: "Usá las flechas para rotar y Inicio para restablecer.",
  },
  en: {
    brand: "Francisco Caparruva",
    home: "Francisco Caparruva — Portfolio",
    role: "Software Engineer · AI Engineer",
    loading: "Loading scene",
    nav: ["About", "Experience", "Projects", "Services", "Contact"],
    subtitle: "Product Engineer · 21 y/o · Computer Science at UBA",
    headline: ["Francisco", "Caparruva"],
    intro:
      "Freelance software engineer since 18. I build platforms, integrations and AI products that run in production. I’m getting started in AI research and working on my first papers, focusing on how to make language model inference more efficient.",
    cta: "See experience",
    secondary: "See projects",
    aboutTitle: "About",
    skillsLabel: "Skills",
    educationLabel: "Education",
    expTitle: "Experience",
    expAccent: "",
    expIntro:
      "Freelancing since I was 18. Every one of these was a system in production, not a demo.",
    details: "View details",
    hide: "Close details",
    responsibilities: "Responsibilities",
    currentLabel: "In progress",
    servicesTitle: "Services",
    contactTitle: ["Have a project", "in mind?"],
    contactIntro:
      "Reach out and we'll talk about your project, an integration or whatever you need to automate.",
    contactCta: "Email me",
    footer: "© 2026 Francisco Caparruva",
    footerTagline: "Built with React, TypeScript and Three.js.",
    top: "Back to top",
    pause: "Pause animations",
    play: "Enable animations",
    menu: "Open navigation",
    close: "Close",
    skip: "Skip to content",
    keyboard: "Use the arrow keys to rotate and Home to reset.",
  },
} as const;
