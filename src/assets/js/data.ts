type Localized<T = string> = { en: T; es: T };

export interface StackItem {
  name: string;
  icon?: string;
  /** Invert a dark logo so it is visible on the dark background. */
  invert?: boolean;
}

export interface Project {
  id: string;
  title: string;
  description: Localized;
  /** One-line summary shown under the title of featured projects. */
  tagline?: Localized;
  /** Key features, shown as a bullet list on featured projects. */
  highlights?: Localized<string[]>;
  /** Short labels shown next to the title, e.g. "PWA". */
  badges?: string[];
  /** Featured projects get the large layout, in array order. */
  featured?: boolean;
  /** No public repo or URL: shows a "private project" note instead of links. */
  private?: boolean;
  /** Detailed stack (name + optional icon) shown on featured projects. */
  stack?: StackItem[];
  tags: string[];
  techIcons: string[];
  icon: string;
  github?: string;
  live?: string;
  preview: "ecommerce" | "mobile" | "api" | "map" | "web" | "dashboard";
  color: "cyan" | "purple" | "blue" | "orange";
}

export const projects: Project[] = [
  {
    id: "compas",
    title: "Compás",
    icon: "🎵",
    featured: true,
    private: true,
    badges: ["PWA"],
    tagline: {
      en: "Management platform for a church worship ministry",
      es: "Plataforma de gestión para un ministerio de alabanza",
    },
    description: {
      en: "Installable progressive web app that runs the Logos Rhema worship ministry day to day. Similar in spirit to worship-planning apps, but built around the team's real needs: who serves when, what is played, and where every instrument is.",
      es: "Aplicación web progresiva e instalable que organiza el día a día del Ministerio de Alabanza Logos Rhema. Parecida a las apps de planificación de alabanza, pero construida alrededor de las necesidades reales del equipo: quién sirve y cuándo, qué se toca y dónde está cada instrumento.",
    },
    highlights: {
      en: [
        "Google sign-in and passkeys, role-based access, server-verified sessions and Firestore security rules with an audit log",
        "Song library, availability calendar and service planner (Kanban and timeline) with assignments and confirmations",
        "Web Push and WhatsApp notifications; installs like a native app and handles going offline",
        "2D/3D stage planner, equipment inventory and loans, and PDF reports",
      ],
      es: [
        "Inicio de sesión con Google y passkeys, roles y permisos, sesiones verificadas en servidor y reglas de seguridad de Firestore con auditoría",
        "Repertorio de canciones, calendario de disponibilidad y planificador de cultos (Kanban y timeline) con asignaciones y confirmaciones",
        "Notificaciones Web Push y por WhatsApp; se instala como una app nativa y tiene modo sin conexión",
        "Planificador de escenario 2D/3D, inventario y préstamos de equipo, y reportes en PDF",
      ],
    },
    stack: [
      { name: "Next.js 16", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" },
      { name: "React 19", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
      { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
      { name: "Tailwind CSS 4", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
      { name: "Firebase Auth + Firestore", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg" },
      { name: "Three.js / React Three Fiber", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/threejs/threejs-original.svg", invert: true },
      { name: "Vitest", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitest/vitest-original.svg" },
      { name: "Vercel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg", invert: true },
      { name: "Cloudinary" },
      { name: "Web Push" },
      { name: "WebAuthn (passkeys)" },
      { name: "Zod" },
      { name: "React Hook Form" },
      { name: "React PDF" },
      { name: "dnd-kit" },
      { name: "Service Worker" },
    ],
    tags: ["Next.js", "React", "TypeScript", "Tailwind", "Firebase", "Three.js", "PWA"],
    techIcons: [
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original-wordmark.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg",
    ],
    preview: "mobile",
    color: "orange",
  },

  {
    id: "internify",
    title: "Internify",
    icon: "🎓",
    featured: true,
    tagline: {
      en: "Internship management platform for university students",
      es: "Plataforma de gestión de prácticas profesionales universitarias",
    },
    description: {
      en: "Internship management and tracking system for university students, including student authentication for the National University of Engineering, internship offer management, and control of application processes and internship tracking.",
      es: "Sistema de gestión y control de prácticas profesionales para estudiantes universitarios: incluye autenticación de estudiantes de la Universidad Nacional de Ingeniería, gestión de ofertas de prácticas y control de los procesos de aplicación y seguimiento.",
    },
    highlights: {
      en: [
        "Student authentication for the Universidad Nacional de Ingeniería (UNI)",
        "Internship offer management and application process control",
        "Internship progress tracking from application to completion",
        "Laravel + Filament back office, React Native mobile client and Firebase",
      ],
      es: [
        "Autenticación de estudiantes de la Universidad Nacional de Ingeniería (UNI)",
        "Gestión de ofertas de prácticas y control del proceso de aplicación",
        "Seguimiento de las prácticas desde la aplicación hasta su cierre",
        "Panel administrativo con Laravel + Filament, cliente móvil en React Native y Firebase",
      ],
    },
    stack: [
      { name: "Laravel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg" },
      { name: "PHP", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg" },
      { name: "Filament", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/filamentphp/filamentphp-original.svg" },
      { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" },
      { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
      { name: "React Native", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
      { name: "Firebase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg" },
    ],
    tags: [
      "Laravel",
      "MySQL",
      "PHP",
      "Tailwind",
      "Filament",
      "Firebase",
      "ReactNative",
    ],
    techIcons: [
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original-wordmark.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original-wordmark.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/reactnative/reactnative-original-wordmark.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original-wordmark.svg",
    ],
    preview: "web",
    color: "cyan",
  },

  {
    id: "portfolio",
    title: "Portfolio",
    icon: "💼",
    featured: true,
    tagline: {
      en: "This site: fast, bilingual and search-ready",
      es: "Este sitio: rápido, bilingüe y optimizado para buscadores",
    },
    description: {
      en: "This very portfolio, built with Astro and Tailwind CSS as a static site with almost no JavaScript.",
      es: "Este mismo portafolio, construido con Astro y Tailwind CSS como sitio estático y casi sin JavaScript.",
    },
    highlights: {
      en: [
        "English and Spanish versions linked with hreflang, canonical URLs and a sitemap",
        "Structured data (Person, ProfilePage) and Open Graph cards for search and sharing",
        "Accessible navigation, keyboard support and reduced-motion handling",
      ],
      es: [
        "Versiones en inglés y español enlazadas con hreflang, URLs canónicas y sitemap",
        "Datos estructurados (Person, ProfilePage) y tarjetas Open Graph para buscadores y redes",
        "Navegación accesible, soporte de teclado y respeto a la preferencia de movimiento reducido",
      ],
    },
    stack: [
      { name: "Astro", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/astro/astro-original.svg" },
      { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
      { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
      { name: "Vercel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg", invert: true },
    ],
    tags: ["Astro", "Tailwind", "TypeScript"],
    techIcons: [
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/astro/astro-original-wordmark.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original-wordmark.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
    ],
    github: "https://github.com/Granpiecito/portfolioAstro",
    live: "https://ljean.is-a.dev",
    preview: "web",
    color: "purple",
  },

    {
    id: "ecotec-system",
    title: "Ecotec Nicaragua Inventory System",
    icon: "🌐",
    description: {
      en: "Inventory management and control system for Ecotec Nicaragua branches. Includes automated ETL processes from their base system Microsoft Great Plains to the management system, allowing inventory control, available spaces per branch, usage analytics, and product sales reports.",
      es: "Sistema de gestión y control de inventarios para las sucursales de Ecotec Nicaragua, el sistema incluye procesos automatizados ETL desde sus sistema base Microsoft Great plans al sistema de gestión, permitiendo llevar un control de inventarios, espacios disponibles por sucursal y analiticas de uso y reportes de producto vendidos.",
    },
    tagline: {
      en: "Multi-branch inventory system with automated ETL",
      es: "Sistema de inventario multisucursal con ETL automatizado",
    },
    highlights: {
      en: [
        "Per-warehouse inventory control, role-based access and product traceability",
        "Python ETL that syncs data from Microsoft Great Plains (SQL Server) into MySQL",
        "Available space per branch, usage analytics and product sales reports",
        "Deployed on FrankenPHP",
      ],
      es: [
        "Control de inventario por almacén, acceso por roles y trazabilidad de productos",
        "ETL en Python que sincroniza datos de Microsoft Great Plains (SQL Server) hacia MySQL",
        "Espacios disponibles por sucursal, analíticas de uso y reportes de productos vendidos",
        "Desplegado sobre FrankenPHP",
      ],
    },
    stack: [
      { name: "Laravel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg" },
      { name: "Filament", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/filamentphp/filamentphp-original.svg" },
      { name: "PHP", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg" },
      { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" },
      { name: "SQL Server", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/microsoftsqlserver/microsoftsqlserver-original.svg" },
      { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
      { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
    ],
    tags: ["Laravel", "Filament", "MySQL", "Python", "SQL", "ETL", "Php", "Tailwind"],
    techIcons: [
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original-wordmark.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/filamentphp/filamentphp-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original-wordmark.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/microsoftsqlserver/microsoftsqlserver-original-wordmark.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original-wordmark.svg",
    ],
    github: "",
    live: "",
    preview: "dashboard",
    color: "purple",
  },

  {
    id: "whatsapp-ai-bot",
    title: "WhatsApp AI Assistant",
    icon: "🤖",
    description: {
      en: "Production-ready WhatsApp automation system built with n8n, Redis, and PostgreSQL. Includes session buffering, Unpaid Bill Checker Tool , customer validation, coverage API checks via coordinates, AI agent with vector database (RAG), dynamic PDF report generation, and human escalation flow.",
      es: "Sistema de automatización para WhatsApp en producción construido con n8n, Redis y PostgreSQL. Incluye buffer por sesión, validación de clientes, revisión de mora, verificación de cobertura mediante coordenadas, agente IA con base vectorial (RAG), generación dinámica de reportes PDFy escalamiento a agente humano.",
    },
    tagline: {
      en: "AI customer-service assistant for WhatsApp, in production",
      es: "Asistente de atención al cliente con IA para WhatsApp, en producción",
    },
    highlights: {
      en: [
        "Per-session message buffering, customer validation and unpaid-bill checks",
        "Service coverage checks from the customer's GPS coordinates",
        "AI agent with a vector database (RAG) and dynamic PDF reports",
        "Escalation to a human agent when needed",
      ],
      es: [
        "Buffer de mensajes por sesión, validación de clientes y revisión de mora",
        "Verificación de cobertura a partir de las coordenadas del cliente",
        "Agente de IA con base vectorial (RAG) y generación dinámica de reportes PDF",
        "Escalamiento a un agente humano cuando hace falta",
      ],
    },
    stack: [
      { name: "n8n", icon: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/n8n.svg" },
      { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" },
      { name: "Redis", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg" },
      { name: "Qdrant", icon: "https://cdn.simpleicons.org/qdrant" },
      { name: "Evolution API" },
      { name: "OpenAI API" },
    ],
    tags: [
      "n8n",
      "Redis",
      "PostgreSQL",
      "QdrantDB",
      "Evolution API",
      "OpenAI Api",
      "LLMs",
      "Automation",
    ],
    techIcons: [
      "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/n8n.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original-wordmark.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original-wordmark.svg",
      "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/redis.svg",
    ],
    github: "",
    live: "https://libertycr.com",
    preview: "mobile",
    color: "blue",
  },

    {
    id: "sime",
    title: "SIME",
    icon: "🏢",
    description: {
      en: "Monitoring system for entrepreneurs in the MEFCCA program. Role-based access control and full CRUD with reporting.",
      es: "Sistema de Monitoreo para emprendedores del programa MEFCCA. Control de acceso basado en roles y CRUD completo con reportes.",
    },
    tagline: {
      en: "Monitoring system for a government entrepreneurship program",
      es: "Sistema de monitoreo para un programa estatal de emprendimiento",
    },
    highlights: {
      en: [
        "Built for MEFCCA to follow up on program entrepreneurs",
        "Role-based access control",
        "Full CRUD with reporting",
      ],
      es: [
        "Desarrollado para el MEFCCA para dar seguimiento a los emprendedores del programa",
        "Control de acceso basado en roles",
        "CRUD completo con reportes",
      ],
    },
    stack: [
      { name: "Laravel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg" },
      { name: "Livewire", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/livewire/livewire-original.svg" },
      { name: "Jetstream", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laraveljetstream/laraveljetstream-original.svg" },
      { name: "PHP", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg" },
      { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" },
      { name: "Vue.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vuejs/vuejs-original.svg" },
      { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
      { name: "GitLab", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/gitlab/gitlab-original.svg" },
    ],
    tags: [
      "Laravel",
      "MySQL",
      "PHP",
      "Vue.js",
      "Tailwind",
      "Jetstream",
      "Livewire",
      "Git"
    ],
    techIcons: [
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/livewire/livewire-original-wordmark.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laraveljetstream/laraveljetstream-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original-wordmark.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vuejs/vuejs-original-wordmark.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/gitlab/gitlab-original-wordmark.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original-wordmark.svg"
    ],
    github: "",
    live: "https://web.archive.org/web/20241003021116/https://www.economiafamiliar.gob.ni/websitemefcca-mvc/",
    preview: "dashboard",
    color: "cyan",
  },

  {
    id: "mapa-apicultura",
    title: "Mapa Apicultura",
    icon: "🐝",
    description: {
      en: "Interactive map for beekeeping zones in Nicaragua. Allows locating and managing apiary points across the country.",
      es: "Mapa interactivo de zonas apícolas en Nicaragua. Permite localizar y gestionar puntos de apiarios en todo el país.",
    },
    tagline: {
      en: "Interactive map of beekeeping zones in Nicaragua",
      es: "Mapa interactivo de zonas apícolas de Nicaragua",
    },
    highlights: {
      en: [
        "Locate and manage apiary points across the country",
        "Map data served from JSON over the Maps API",
        "Interface designed in Figma",
      ],
      es: [
        "Localiza y gestiona puntos de apiarios en todo el país",
        "Datos del mapa en JSON sobre la API de mapas",
        "Interfaz diseñada en Figma",
      ],
    },
    stack: [
      { name: "HTML", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" },
      { name: "CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" },
      { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
      { name: "Bootstrap", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg" },
      { name: "Google Maps API", icon: "https://cdn.simpleicons.org/googlemaps" },
      { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg" },
    ],
    tags: [
      "Json",
      "Html",
      "Css",
      "JavaScript",
      "Bootstrap",
      "Maps API",
      "Figma",
    ],
    techIcons: [
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original-wordmark.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original-wordmark.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original-wordmark.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg",
    ],
    github: "",
    live: "https://web.archive.org/web/20240810175114/http://mapaapicultura.economiafamiliar.gob.ni/",
    preview: "map",
    color: "purple",
  },
  {
    id: "mapa-vivero",
    title: "Nicaragua Exótica",
    icon: "🌿",
    description: {
      en: "Interactive map for nurseries, zoos, and botanical gardens in Nicaragua. Allows locating and managing points of interest across the country.",
      es: "Mapa Iteractivo de viveros, Zoologicos y Jardines Botánicos en Nicaragua. Permite localizar y gestionar puntos de interés en todo el país.",
    },
    tagline: {
      en: "Interactive map of nurseries, zoos and botanical gardens",
      es: "Mapa interactivo de viveros, zoológicos y jardines botánicos",
    },
    highlights: {
      en: [
        "Locate and manage points of interest across Nicaragua",
        "Map data served from JSON over the Maps API",
        "Interface designed in Figma",
      ],
      es: [
        "Localiza y gestiona puntos de interés en toda Nicaragua",
        "Datos del mapa en JSON sobre la API de mapas",
        "Interfaz diseñada en Figma",
      ],
    },
    stack: [
      { name: "HTML", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" },
      { name: "CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" },
      { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
      { name: "Bootstrap", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg" },
      { name: "Google Maps API", icon: "https://cdn.simpleicons.org/googlemaps" },
      { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg" },
    ],
    tags: [
      "Json",
      "Html",
      "Css",
      "JavaScript",
      "Bootstrap",
      "Maps API",
      "Figma",
    ],
    techIcons: [
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original-wordmark.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original-wordmark.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original-wordmark.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg",
    ],
    github: "",
    live: "https://web.archive.org/web/20240809213426/https://mapanicaraguaexotica.economiafamiliar.gob.ni/",
    preview: "map",
    color: "blue",
  },

  {
    id: "nica-places",
    title: "Nica Places",
    icon: "📍",
    description: {
      en: "Discovery app for tourist spots and hidden gems across Nicaragua. Built with a clean, mobile-friendly interface, created for the Hackathon Nicaragua 2023.",
      es: "App de descubrimiento de lugares turísticos y joyas escondidas de Nicaragua. Interfaz limpia y adaptada para móviles, creada para el Hackathon Nicaragua 2023.",
    },
    tagline: {
      en: "Tourism discovery app built at Hackathon Nicaragua 2023",
      es: "App de turismo creada en el Hackathon Nicaragua 2023",
    },
    highlights: {
      en: [
        "Discover tourist spots and hidden gems across Nicaragua",
        "Clean, mobile-first interface",
        "Built during Hackathon Nicaragua 2023",
      ],
      es: [
        "Descubre lugares turísticos y joyas escondidas de Nicaragua",
        "Interfaz limpia pensada para móviles",
        "Creada durante el Hackathon Nicaragua 2023",
      ],
    },
    stack: [
      { name: "Flutter", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg" },
      { name: "Dart", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dart/dart-original.svg" },
      { name: "Google Maps API", icon: "https://cdn.simpleicons.org/googlemaps" },
    ],
    tags: ["Flutter", "Dart", "Google Maps API"],
    techIcons: [
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dart/dart-original-wordmark.svg",
    ],
    github: "https://github.com/Granpiecito/Aspire-Code",
    live: "",
    preview: "mobile",
    color: "orange",
  }
];

export const techs = [
  {
    name: "HTML5",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original-wordmark.svg",
  },
  {
    name: "PHP",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg",
  },
  {
    name: "Java",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
  },
  {
    name: "TypeScript",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
  },
  {
    name: "Flutter",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg",
  },
  {
    name: "Dart",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dart/dart-original-wordmark.svg",
  },
  {
    name: "Astro",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/astro/astro-original-wordmark.svg",
  },
  {
    name: "Laravel",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg",
  },
  {
    name: "Filament",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/filamentphp/filamentphp-original.svg",
  },
  {
    name: "Livewire",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/livewire/livewire-original-wordmark.svg",
  },
  {
    name: "Jetstream",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laraveljetstream/laraveljetstream-original.svg",
  },
  {
    name: "Tailwind",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original-wordmark.svg",
  },
  {
    name: "MySQL",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original-wordmark.svg",
  },
  {
    name: "SQL Server",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/microsoftsqlserver/microsoftsqlserver-original-wordmark.svg",
  },
  {
    name: "PostgreSQL",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original-wordmark.svg",
  },
  {
    name: "Python",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original-wordmark.svg",
  },
  {
    name: "JavaScript",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
  },
  {
    name: "CSS3",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original-wordmark.svg",
  },
  {
    name: "Figma",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg",
  },
  {
    name: "Vue.js",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vuejs/vuejs-original-wordmark.svg",
  },
  {
    name: "Vite.js",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg",
  },
  {
    name: "Git",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/gitlab/gitlab-original-wordmark.svg",
  },
  {
    name: "GitHub",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original-wordmark.svg",
  },
  {
    name: "Git Actions",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/githubactions/githubactions-original-wordmark.svg",
  },
  {
    name: "Composer",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/composer/composer-original.svg",
  },
  {
    name: "Bootstrap",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original-wordmark.svg",
  },
  {
    name: "Bun",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bun/bun-original.svg",
  },
  {
    name: "Yarn",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/yarn/yarn-original-wordmark.svg",
  },
  {
    name: "PNPM",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pnpm/pnpm-original-wordmark.svg",
  },
  {
    name: "N8N",
    icon: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/n8n.svg",
  },
  {
    name: "Redis",
    icon: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/redis.svg",
  },
  {
    name: "Next.js",
    icon: "https://cdn.simpleicons.org/nextdotjs/white",
  },
  {
    name: "React",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
  },
  {
    name: "Firebase",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg",
  },
  {
    name: "Three.js",
    icon: "https://cdn.simpleicons.org/threedotjs/white",
  },
  {
    name: "PWA",
    icon: "https://cdn.simpleicons.org/pwa",
  },
  {
    name: "WebAuthn",
    icon: "https://cdn.simpleicons.org/webauthn/white",
  },
  {
    name: "Cloudinary",
    icon: "https://cdn.simpleicons.org/cloudinary",
  },
  {
    name: "Zod",
    icon: "https://cdn.simpleicons.org/zod",
  },
  {
    name: "React Hook Form",
    icon: "https://cdn.simpleicons.org/reacthookform",
  },
  {
    name: "Vitest",
    icon: "https://cdn.simpleicons.org/vitest",
  },
  {
    name: "Vercel",
    icon: "https://cdn.simpleicons.org/vercel/white",
  },
];

export const personal = {
  // Canonical name: use this exact string as the first mention everywhere (site, GitHub, LinkedIn, CV).
  fullName: "Leroy Jeanpierre Perryman Alemán",
  givenName: "Leroy Jeanpierre",
  familyName: "Perryman Alemán",
  name: "Leroy Perryman",
  alternateNames: ["Leroy Perryman Alemán", "Leroy Jeanpierre Perryman", "Leroy Perryman", "JeanDev"],
  alias: "JeanDev",
  country: "NI",
  knowsAbout: [
    "PHP", "Laravel", "Filament", "MySQL", "PostgreSQL", "Redis", "REST APIs",
    "JavaScript", "TypeScript", "Tailwind CSS", "n8n", "Workflow automation",
    "Python", "Web scraping", "React Native",
  ],
  role: { en: "Fullstack Developer", es: "Desarrollador Fullstack" },
  bio: {
    en: "Systems Engineer focused on backend development and automation-driven systems. Experienced in building full-stack applications, API integrations, ETL workflows, and scalable architectures using Laravel, PostgreSQL, Redis, and modern web technologies. Passionate about problem-solving, system design, and building reliable solutions that deliver real-world impact.",
    es: "Ingeniero en Sistemas enfocado en desarrollo backend y sistemas orientados a la automatización. Experiencia construyendo aplicaciones full-stack, integraciones con APIs, procesos ETL y arquitecturas escalables utilizando Laravel, PostgreSQL, Redis y tecnologías web modernas. Apasionado por la resolución de problemas, el diseño de sistemas y la creación de soluciones confiables con impacto real.",
  },
  email: "jeanpierresperrymanaleman@gmail.com",
  github: "https://github.com/Granpiecito",
  linkedin: "https://www.linkedin.com/in/leroy-perryman-aleman/",
  cv: {
    en: "/CV-Leroy-Jeanpierre-Perryman-en.pdf",
    es: "/CV-Leroy-Jeanpierre-Perryman-es.pdf",
  },
};

export const seo = {
  // Paste the content value of Google Search Console's "HTML tag" verification here, then deploy.
  googleSiteVerification: "",
  ogImage: "/og.png",
};

export interface ExperienceItem {
  company: string;
  /** Optional note after the company name, e.g. "formerly MEFCCA". */
  companyNote?: Localized;
  role: Localized;
  /** Engagement type, e.g. internship or project contract. */
  type?: Localized;
  /** Machine-readable dates (YYYY-MM) for <time datetime>. */
  start: string;
  end?: string;
  period: Localized;
  location?: string;
  points: Localized<string[]>;
  stack: string[];
  kind: "work" | "education";
}

// Newest first. Source: CV (2026).
export const experience: ExperienceItem[] = [
  {
    company: "SOLARSYS",
    companyNote: { en: "Outsourcing", es: "Outsourcing" },
    role: { en: "Python Developer", es: "Desarrollador Python" },
    type: { en: "Project contract", es: "Contrato por proyecto" },
    start: "2026-01",
    end: "2026-02",
    period: { en: "Jan – Feb 2026", es: "Ene – Feb 2026" },
    points: {
      en: [
        "Built Python automation tools to extract information from web portals.",
        "Implemented web scraping with Playwright, Selenium and Pyppeteer.",
        "Automated the collection, validation and processing of data from multiple web sources.",
      ],
      es: [
        "Desarrollé herramientas de automatización en Python para extraer información de portales web.",
        "Implementé procesos de web scraping con Playwright, Selenium y Pyppeteer.",
        "Automaticé la recopilación, validación y procesamiento de datos de múltiples fuentes web.",
      ],
    },
    stack: ["Python", "Playwright", "Selenium", "Pyppeteer"],
    kind: "work",
  },
  {
    company: "Ecotec Nicaragua",
    role: { en: "Full Stack Developer", es: "Desarrollador Full Stack" },
    type: { en: "Project contract", es: "Contrato por proyecto" },
    start: "2025-08",
    end: "2025-10",
    period: { en: "Aug – Oct 2025", es: "Ago – Oct 2025" },
    points: {
      en: [
        "Built an inventory management system for a company with multiple branches and a production plant.",
        "Implemented per-warehouse inventory control, role-based authentication and product traceability.",
        "Designed a SQL Server ↔ MySQL integration and Python ETL processes to sync and centralize data with less manual work.",
        "Deployed the Laravel application on FrankenPHP.",
      ],
      es: [
        "Desarrollé un sistema de gestión de inventario para una empresa con múltiples sucursales y una planta de producción.",
        "Implementé control de inventario por almacén, autenticación basada en roles y trazabilidad de productos.",
        "Diseñé la integración SQL Server ↔ MySQL y procesos ETL en Python para sincronizar y centralizar datos con menos trabajo manual.",
        "Desplegué la aplicación Laravel sobre FrankenPHP.",
      ],
    },
    stack: ["Laravel", "Filament", "MySQL", "SQL Server", "Python", "Tailwind", "FrankenPHP"],
    kind: "work",
  },
  {
    company: "TiCloud",
    role: { en: "Backend & Automation Developer", es: "Desarrollador Backend y Automatización" },
    type: { en: "Professional services", es: "Servicios profesionales" },
    start: "2025-06",
    end: "2025-07",
    period: { en: "Jun – Jul 2025", es: "Jun – Jul 2025" },
    points: {
      en: [
        "Built a WhatsApp Business assistant with n8n, Evolution API and LLMs to automate customer service.",
        "Designed automation flows with PostgreSQL, Redis, Qdrant and external APIs for conversational memory, RAG and document processing.",
        "Optimized a critical API: response time from 40 s to 15 s (−62.5%) and answer accuracy from 30% to 80%.",
        "Automated identity, coverage and record validations through external service integrations.",
      ],
      es: [
        "Desarrollé un asistente para WhatsApp Business con n8n, Evolution API y LLMs para automatizar la atención al cliente.",
        "Diseñé flujos de automatización con PostgreSQL, Redis, Qdrant y APIs externas para memoria conversacional, RAG y procesamiento documental.",
        "Optimicé una API crítica: tiempo de respuesta de 40 s a 15 s (−62.5%) y precisión de respuestas del 30% al 80%.",
        "Automaticé validaciones de identidad, cobertura y registros integrando servicios externos.",
      ],
    },
    stack: ["n8n", "PostgreSQL", "Redis", "Qdrant", "Evolution API", "LLMs"],
    kind: "work",
  },
  {
    company: "Ministerio para la Promoción de Emprendimientos",
    companyNote: { en: "formerly MEFCCA", es: "anteriormente MEFCCA" },
    role: { en: "Systems Analyst & Developer", es: "Analista Desarrollador de Sistemas" },
    start: "2024-05",
    end: "2024-09",
    period: { en: "May – Sep 2024", es: "May – Sep 2024" },
    points: {
      en: [
        "Developed and maintained institutional applications in Visual Basic and SQL Server 2012, and redesigned Crystal Reports.",
        "Contributed to new MySQL-based projects that modernized internal solutions.",
        "Administered Ubuntu servers with Apache and Nginx; restored the Postfix mail server after a security incident (backups, SSL/TLS, networking).",
        "Managed version control with Git, GitHub and GitLab on collaborative projects.",
      ],
      es: [
        "Desarrollé y mantuve aplicaciones institucionales en Visual Basic y SQL Server 2012, y rediseñé reportes en Crystal Reports.",
        "Participé en nuevos proyectos con MySQL para modernizar soluciones internas.",
        "Administré servidores Ubuntu con Apache y Nginx; restauré el servidor de correo Postfix tras un incidente de seguridad (respaldos, SSL/TLS, red).",
        "Gestioné el control de versiones con Git, GitHub y GitLab en proyectos colaborativos.",
      ],
    },
    stack: ["Visual Basic", "SQL Server", "MySQL", "Ubuntu", "Apache", "Nginx", "Postfix"],
    kind: "work",
  },
  {
    company: "Financiera FAMA S.A.",
    role: { en: "Process Quality Intern", es: "Pasante de Calidad de Procesos" },
    type: { en: "Internship", es: "Pasantía" },
    start: "2024-02",
    end: "2024-05",
    period: { en: "Feb – May 2024", es: "Feb – May 2024" },
    points: {
      en: [
        "Ran risk-oriented audits of internal processes and information assets.",
        "Evaluated security controls and wrote technical documentation and operating procedures.",
      ],
      es: [
        "Ejecuté auditorías orientadas al análisis de riesgos sobre procesos internos y activos de información.",
        "Evalué controles de seguridad y elaboré documentación técnica y procedimientos operativos.",
      ],
    },
    stack: ["Risk analysis", "Process audit", "Documentation"],
    kind: "work",
  },
  {
    company: "Universidad Nacional de Ingeniería (UNI)",
    role: { en: "Systems Engineer (B.S. Systems Engineering)", es: "Ingeniero en Sistemas" },
    type: { en: "Degree", es: "Título" },
    start: "2026-11",
    period: { en: "Degree conferred Nov 2026", es: "Titulado nov. 2026" },
    location: "Managua, Nicaragua",
    points: {
      en: [
        "Systems Engineering degree conferred in November 2026 and published in La Gaceta, Diario Oficial.",
        "Coursework completed in December 2023.",
      ],
      es: [
        "Título de Ingeniero en Sistemas otorgado en noviembre de 2026 y publicado en La Gaceta, Diario Oficial.",
        "Egresado en diciembre de 2023.",
      ],
    },
    stack: [],
    kind: "education",
  },
];
