export const HOME_ROUTES = [
  { id: "home-en", path: "/", file: "index.html", lang: "en" },
  { id: "home-es", path: "/es/", file: "es/index.html", lang: "es" },
];

export const CASE_ROUTES = [
  { id: "case-en", path: "/work/marfen/", file: "work/marfen/index.html", lang: "en" },
  { id: "case-es", path: "/es/trabajos/marfen/", file: "es/trabajos/marfen/index.html", lang: "es" },
];

export const CV_ROUTES = [
  { id: "cv-en", path: "/cv/en/", file: "cv/en/index.html", lang: "en" },
  { id: "cv-es", path: "/cv/es/", file: "cv/es/index.html", lang: "es" },
];

export const SERVICE_ROUTES = [
  { id: "web-en", path: "/services/web-development/", file: "services/web-development/index.html", lang: "en" },
  { id: "web-es", path: "/es/servicios/desarrollo-web/", file: "es/servicios/desarrollo-web/index.html", lang: "es" },
  { id: "automation-en", path: "/services/automation-and-integrations/", file: "services/automation-and-integrations/index.html", lang: "en" },
  { id: "automation-es", path: "/es/servicios/automatizacion-e-integraciones/", file: "es/servicios/automatizacion-e-integraciones/index.html", lang: "es" },
  { id: "software-en", path: "/services/custom-software-development/", file: "services/custom-software-development/index.html", lang: "en" },
  { id: "software-es", path: "/es/servicios/software-a-medida/", file: "es/servicios/software-a-medida/index.html", lang: "es" },
  { id: "ai-en", path: "/services/applied-ai/", file: "services/applied-ai/index.html", lang: "en" },
  { id: "ai-es", path: "/es/servicios/inteligencia-artificial-aplicada/", file: "es/servicios/inteligencia-artificial-aplicada/index.html", lang: "es" },
];
export const PARTNERSHIP_ROUTES = [
  { id: "partnership-en", path: "/partnerships/", file: "partnerships/index.html", lang: "en" },
  { id: "partnership-es", path: "/es/colaboraciones/", file: "es/colaboraciones/index.html", lang: "es" },
];
export const PUBLIC_ROUTES = [...HOME_ROUTES, ...CASE_ROUTES, ...SERVICE_ROUTES, ...PARTNERSHIP_ROUTES];

export const SITE_ORIGIN = "https://mgalvan.dev";
export const OG_IMAGE = `${SITE_ORIGIN}/og-image.png`;
export const MARFEN_URL = "https://marfen.com.ar/";
export const CASE_PATHS = { en: "/work/marfen/", es: "/es/trabajos/marfen/" };
export const SERVICE_IDS = ["web", "software", "automation", "ai"];
export const CONTACT_SERVICE_IDS = ["web", "automation", "software", "ai", "maintenance", "partnership"];

export const studioCopy = {
  es: {
    role: "Estudio de software",
    nav: ["Trabajo", "Servicios", "Estudio"],
    contact: "Contacto",
    talk: "Hablemos",
    langSwitch: "EN",
    eyebrow: "Estudio de software · Argentina",
    title: "Construimos software para hacer crecer negocios.",
    description:
      "Diseñamos y desarrollamos productos digitales, plataformas web y soluciones tecnológicas para empresas.",
    primary: "Hablemos de tu proyecto",
    secondary: "Conocé nuestro trabajo",
    workTitle: "Nuestro trabajo.",
    workIntro: "Ideas que toman forma en productos digitales, pensados para necesidades concretas.",
    product: "Producto propio · En producción",
    productDescription:
      "Ventas, stock, caja y reportes reunidos en un sistema para el trabajo diario de un comercio.",
    case: "Ver caso de estudio de Marfen",
    visit: "Visitar marfen.com.ar",
    synthetic: "Capturas del entorno de demostración con datos sintéticos.",
    serviceTitle: "Soluciones para lo que sigue.",
    serviceIntro:
      "Cuatro formas de abordar los desafíos digitales de tu empresa, con una mirada puesta en el negocio.",
    serviceNames: [
      "Desarrollo web",
      "Software a medida",
      "Automatización e integraciones",
      "Inteligencia artificial aplicada",
    ],
    serviceDescriptions: [
      "Sitios, landing pages y plataformas que presentan tu empresa y facilitan el contacto con tus clientes.",
      "Sistemas de gestión, plataformas digitales, herramientas internas y aplicaciones web y móviles a la medida de tu negocio.",
      "Conectamos herramientas y automatizamos tareas para reducir el trabajo manual repetitivo.",
      "Diseñamos e implementamos soluciones de inteligencia artificial para resolver necesidades concretas de tu negocio.",
    ],
    consult: "Consultar",
    continuity: "Las soluciones también necesitan continuidad.",
    maintenance: "Mantenimiento, infraestructura y evolución con alcance y condiciones acordados.",
    aiPrinciple: "No recomendamos IA cuando una solución convencional es más adecuada.",
    approachTitle: "Primero entendemos. Después construimos.",
    approachIntro: "Partimos del problema, evaluamos las opciones y construimos con un alcance acordado.",
    steps: [
      ["Entender", "Conocemos tu contexto, tus procesos y tus objetivos."],
      ["Definir", "Evaluamos alternativas y acordamos alcance y entregables."],
      ["Construir", "Desarrollamos con revisiones acordadas."],
      ["Evolucionar", "Entregamos y acordamos el acompañamiento necesario."],
    ],
    founderTitle: "Ingeniería con mirada de producto.",
    founderBody: [
      "Soy Marco Galván, fundador de mgalvan.dev. Combino ingeniería de software, arquitectura y desarrollo de producto para construir soluciones que tengan sentido para las empresas y las personas que las utilizan.",
      "Creo en entender bien los problemas, construir con criterio y desarrollar software pensado para evolucionar.",
    ],
    faqTitle: "Las preguntas importan.",
    questions: [
      ["¿Necesito desarrollar todo desde cero?", "No necesariamente. Primero evaluamos si una herramienta existente o una integración puede resolver la necesidad."],
      ["¿Cómo se define el alcance?", "Conversamos sobre el problema, evaluamos alternativas y acordamos los entregables antes de comenzar."],
      ["¿Quién es dueño del software?", "La propuesta establece los derechos sobre los entregables, el código y los componentes de terceros o reutilizables."],
      ["¿Ofrecen mantenimiento?", "Sí. Podemos acordar soporte y evolución con alcance y condiciones definidos."],
    ],
    rights: "Todos los derechos reservados.",
    imageAlts: ["Punto de venta de Marfen", "Inventario de Marfen", "Reportes de Marfen"],
  },
  en: {
    role: "Software Studio",
    nav: ["Work", "Services", "Studio"],
    contact: "Contact",
    talk: "Let's talk",
    langSwitch: "ES",
    eyebrow: "Software Studio · Argentina",
    title: "We build software that moves businesses forward.",
    description:
      "We design and develop digital products, web platforms, and technology solutions for businesses.",
    primary: "Let's talk about your project",
    secondary: "Explore our work",
    workTitle: "Our work.",
    workIntro: "Ideas shaped into digital products for specific needs.",
    product: "Our product · Live",
    productDescription:
      "Sales, inventory, cash management and reports together in a system for everyday retail operations.",
    case: "View the Marfen case study",
    visit: "Visit marfen.com.ar",
    synthetic: "Screenshots from a demonstration environment with synthetic data.",
    serviceTitle: "Solutions for what's next.",
    serviceIntro:
      "Four ways to address your company's digital challenges, with a focus on the business.",
    serviceNames: ["Web development", "Custom software", "Automation and integrations", "Applied artificial intelligence"],
    serviceDescriptions: [
      "Websites, landing pages and platforms that present your business and make it easier for customers to get in touch.",
      "Management systems, digital platforms, internal tools, and web and mobile applications tailored to your business.",
      "We connect tools and automate tasks to reduce repetitive manual work.",
      "We design and implement AI solutions to address specific business needs.",
    ],
    consult: "Discuss",
    continuity: "Solutions need continuity too.",
    maintenance: "Maintenance, infrastructure and ongoing improvements under agreed terms.",
    aiPrinciple: "We do not recommend AI when a conventional solution is more suitable.",
    approachTitle: "Understand first. Build with purpose.",
    approachIntro: "We start with the problem, assess the options and build within an agreed scope.",
    steps: [
      ["Understand", "We learn about your context, processes and goals."],
      ["Define", "We assess alternatives and agree on scope and deliverables."],
      ["Build", "We develop with agreed review points."],
      ["Evolve", "We deliver and agree on the support you need."],
    ],
    founderTitle: "Engineering with a product perspective.",
    founderBody: [
      "I'm Marco Galván, founder of mgalvan.dev. I combine software engineering, architecture, and product development to build solutions that make sense for the businesses and people who use them.",
      "I believe in understanding problems thoroughly, building with purpose, and developing software designed to evolve.",
    ],
    faqTitle: "Questions matter.",
    questions: [
      ["Do I need to build everything from scratch?", "Not necessarily. We first consider whether an existing tool or integration can meet the need."],
      ["How do you define the scope?", "We discuss the problem, assess options and agree on deliverables before work begins."],
      ["Who owns the software?", "The proposal sets out the rights to deliverables, source code and any third-party or reusable components."],
      ["Do you offer maintenance?", "Yes. We can agree on ongoing support and improvements with a defined scope and terms."],
    ],
    rights: "All rights reserved.",
    imageAlts: ["Marfen point of sale", "Marfen inventory", "Marfen reports"],
  },
};

export const contactCopy = {
  es: {
    title: "Construyamos algo juntos.",
    text: "Contanos sobre tu negocio y tu proyecto. Evaluaremos qué solución tiene sentido para vos.",
    emailLabel: "Enviar un correo",
    whatsappLabel: "Escribir por WhatsApp",
    submit: "Enviar consulta",
    success: "Recibimos tu consulta. Gracias por contarnos sobre tu proyecto.",
    error: "No pudimos enviar tu consulta. Intentá nuevamente.",
    labels: {
      name: "Nombre",
      email: "Correo electrónico",
      company: "Empresa",
      service: "Servicio de interés",
      message: "¿Qué necesitás resolver?",
    },
  },
  en: {
    title: "Let's build something together.",
    text: "Tell us about your business and your project. We’ll explore what kind of solution makes sense for you.",
    emailLabel: "Send an email",
    whatsappLabel: "Message us on WhatsApp",
    submit: "Send inquiry",
    success: "We received your inquiry. Thank you for telling us about your project.",
    error: "Your inquiry couldn't be sent. Please try again.",
    labels: {
      name: "Name",
      email: "Email",
      company: "Company",
      service: "Service of interest",
      message: "What do you need to solve?",
    },
  },
};

export const FORBIDDEN_CLAIMS = [
  /USD|US\$|\$\s?\d/,
  /garantiz|guarantee/i,
  /24\/7/,
  /ilimitad|unlimited/i,
  /\d+\s?%/,
  /testimoni/i,
  /Amparo Seguros/i,
  /años de experiencia|years of experience/i,
  /independent software consulting|consultoría tecnológica|socio tecnológico/i,
  /Dam Squad|Helmcode/i,
];
