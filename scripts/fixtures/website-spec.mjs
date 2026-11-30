export const SPEC_ORDER = ["outcomes", "services", "projects", "products", "process", "about", "faq", "contact"];

export const MARFEN_URL = "https://marfen.com.ar/";

export const spec = {
  es: {
    metadata: {
      title: "Marco Galván | Consultoría tecnológica y desarrollo de software",
      description:
        "Desarrollo sitios web, automatizo procesos y creo software a medida para empresas. Trabajá directamente conmigo desde el diagnóstico hasta la entrega.",
    },
    navigation: ["Servicios", "Proyectos", "Productos", "Sobre mí", "Contacto"],
    hero: {
      eyebrow: "Socio tecnológico independiente",
      title: "Más oportunidades de negocio. Menos trabajo manual.",
      description:
        "Desarrollo sitios web, automatizo procesos y construyo software a medida para empresas que quieren vender mejor y simplificar sus operaciones.",
      primaryCta: "Hablemos de tu proyecto",
      secondaryCta: "Explorar servicios",
      trust: "Trato directo, soluciones a medida y acompañamiento desde el diagnóstico hasta la entrega.",
    },
    outcomes: {
      title: "Tecnología al servicio de tu negocio",
      items: [
        ["Vender mejor", "Presentá tu oferta con claridad y facilitá el contacto de potenciales clientes."],
        ["Ahorrar tiempo", "Reducí tareas manuales y conectá herramientas que hoy funcionan por separado."],
        ["Operar mejor", "Organizá información y procesos con herramientas adaptadas a tu operación."],
      ],
    },
    services: {
      title: "Soluciones para las necesidades de tu empresa",
      cta: "Consultar por un proyecto",
      itemCta: "Consultar por este servicio",
      items: [
        {
          id: "web",
          title: "Sitios web y landing pages",
          description: "Presentá tu negocio con claridad y facilitá que potenciales clientes se pongan en contacto.",
          signal: "Tu negocio depende de las redes sociales para mostrar su oferta.",
          example: "Landing comercial",
        },
        {
          id: "automation",
          title: "Automatización e integraciones",
          description: "Conectá tus herramientas y reducí las tareas manuales que ocupan tiempo de tu equipo.",
          signal: "Tu equipo copia datos entre herramientas.",
          example: "Integración de APIs",
        },
        {
          id: "software",
          title: "Software a medida",
          description: "Construí sistemas de gestión, portales y herramientas internas adaptados a tus procesos.",
          signal: "Las planillas ya no alcanzan para organizar tus procesos.",
          example: "Portal de clientes",
        },
        {
          id: "ai",
          title: "Inteligencia artificial aplicada",
          description: "Incorporá asistentes y flujos inteligentes cuando aporten valor real a tu operación.",
          signal: "Procesás muchas consultas o documentos manualmente.",
          example: "Clasificación de documentos",
        },
        {
          id: "maintenance",
          title: "Mantenimiento y evolución",
          description: "Mantené tus soluciones actualizadas y acompañá nuevas necesidades con soporte acordado.",
          signal: "Necesitás mantener y evolucionar tus sistemas.",
          example: "Actualizaciones y mejoras",
        },
      ],
    },
    projects: {
      title: "Experiencia aplicada a problemas reales",
      intro:
        "Diseño y desarrollo soluciones de software con foco en su uso real, desde la definición del problema hasta la implementación.",
    },
    products: {
      title: "Productos que construyo y evoluciono",
      description: "Software de gestión para comercios que centraliza ventas, stock y caja.",
      cta: "Conocer Marfen",
    },
    process: {
      title: "Del problema a una solución concreta",
      steps: [
        ["Entendemos tu negocio", "Conversamos sobre tus procesos, problemas y objetivos."],
        [
          "Encontramos la solución adecuada",
          "Evalúo integrar herramientas existentes, automatizar o desarrollar software; defino alcance, inversión y criterios de aceptación.",
        ],
        ["Construimos e implementamos", "Trabajo directamente con vos, con alcance y revisiones acordadas."],
        ["Evolucionamos la solución", "Entrego la solución y documentación; podemos acordar mantenimiento continuo."],
      ],
    },
    about: {
      text: "Soy Marco Galván, desarrollador de software y creador de productos. Trabajo de manera independiente con empresas para entender sus necesidades y construir soluciones tecnológicas que tengan sentido para su negocio. Vas a tratar directamente conmigo durante el diagnóstico, la implementación y la entrega.",
    },
    faq: {
      title: "Preguntas frecuentes",
      items: [
        [
          "¿Cuánto cuesta un proyecto?",
          "Depende del alcance y la complejidad. Después de conocer tu necesidad, preparo una propuesta con inversión y entregables definidos.",
        ],
        [
          "¿Cuánto demora?",
          "Defino el cronograma según el alcance, las dependencias y mi disponibilidad, antes de comenzar.",
        ],
        [
          "¿Necesito desarrollar todo desde cero?",
          "No. Primero evalúo si una herramienta existente o una integración puede resolver el problema.",
        ],
        [
          "¿De quién es el software?",
          "La propuesta establece los derechos sobre los entregables, el código y los componentes de terceros o reutilizables.",
        ],
        [
          "¿Ofrecés mantenimiento?",
          "Sí, podemos acordar soporte y evolución con alcance y condiciones definidos.",
        ],
      ],
    },
    contact: {
      title: "Hablemos de tu negocio",
      text: "Contame qué necesitás resolver. Podemos conversar sobre tu situación y evaluar qué solución tiene sentido para tu empresa.",
      submit: "Enviar consulta",
      success: "Recibí tu consulta. Gracias por contarme sobre tu proyecto.",
      error: "No se pudo enviar tu consulta. Intentá nuevamente.",
      labels: {
        name: "Nombre",
        email: "Correo electrónico",
        company: "Empresa",
        service: "Servicio de interés",
        message: "¿Qué necesitás resolver?",
      },
    },
  },
  en: {
    metadata: {
      title: "Marco Galván | Independent Software Consulting",
      description:
        "I build websites, automate workflows, and develop custom software for businesses, working directly with you from discovery through delivery.",
    },
    navigation: ["Services", "Projects", "Products", "About", "Contact"],
    hero: {
      eyebrow: "Independent technology partner",
      title: "More business opportunities. Less manual work.",
      description:
        "I build websites, automate workflows, and develop custom software for businesses that want to improve sales processes and simplify operations.",
      primaryCta: "Let's talk about your project",
      secondaryCta: "Explore services",
      trust: "Direct collaboration, tailored solutions, and guidance from discovery through delivery.",
    },
    outcomes: {
      title: "Technology that works for your business",
      items: [
        [
          "Improve sales processes",
          "Present your offering clearly and make it easier for potential customers to reach you.",
        ],
        ["Save time", "Reduce manual tasks and connect tools that currently work in isolation."],
        ["Simplify operations", "Organize information and processes with tools tailored to your business."],
      ],
    },
    services: {
      title: "Solutions for your business needs",
      cta: "Discuss a project",
      itemCta: "Discuss this service",
      items: [
        {
          id: "web",
          title: "Websites and landing pages",
          description: "Present your business clearly and make it easier for potential customers to get in touch.",
          signal: "Your business relies on social media to showcase its offering.",
          example: "Business landing page",
        },
        {
          id: "automation",
          title: "Automation and integrations",
          description: "Connect your tools and reduce manual tasks that take up your team's time.",
          signal: "Your team copies data between tools.",
          example: "API integration",
        },
        {
          id: "software",
          title: "Custom software",
          description: "Build management systems, portals, and internal tools tailored to your processes.",
          signal: "Spreadsheets no longer meet your operational needs.",
          example: "Customer portal",
        },
        {
          id: "ai",
          title: "Applied artificial intelligence",
          description: "Introduce assistants and intelligent workflows where they add real value to your operations.",
          signal: "You manually process large volumes of inquiries or documents.",
          example: "Document classification",
        },
        {
          id: "maintenance",
          title: "Maintenance and evolution",
          description: "Keep your solutions up to date and address new needs with agreed support.",
          signal: "You need to maintain and improve your systems.",
          example: "Updates and improvements",
        },
      ],
    },
    projects: {
      title: "Experience applied to real-world problems",
      intro: "I design and build software around real-world use, from defining the problem to implementation.",
    },
    products: {
      title: "Products I build and evolve",
      description: "Retail management software that brings sales, inventory, and cash register management together.",
      cta: "Explore Marfen",
    },
    process: {
      title: "From problem to practical solution",
      steps: [
        ["Understand your business", "We discuss your processes, challenges, and goals."],
        [
          "Find the right solution",
          "I evaluate existing tools, automation, or custom development and define scope, investment, and acceptance criteria.",
        ],
        ["Build and implement", "I work directly with you within an agreed scope and review process."],
        ["Evolve the solution", "I deliver the solution and documentation, with optional ongoing maintenance."],
      ],
    },
    about: {
      text: "I'm Marco Galván, a software developer and product builder. I work independently with businesses to understand their needs and build technology solutions that make sense for them. You'll work directly with me throughout discovery, implementation, and delivery.",
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        [
          "How much does a project cost?",
          "It depends on scope and complexity. After understanding your needs, I prepare a proposal with defined pricing and deliverables.",
        ],
        [
          "How long does it take?",
          "I agree on a timeline based on scope, dependencies, and availability before starting.",
        ],
        [
          "Do I need to build everything from scratch?",
          "No. I first evaluate whether an existing tool or integration can solve the problem.",
        ],
        [
          "Who owns the software?",
          "The proposal defines rights to deliverables, source code, and third-party or reusable components.",
        ],
        [
          "Do you offer maintenance?",
          "Yes, we can agree on ongoing support and improvements with a defined scope and terms.",
        ],
      ],
    },
    contact: {
      title: "Let's talk about your business",
      text: "Tell me what you need to solve. We can discuss your situation and evaluate what solution makes sense for your business.",
      submit: "Send inquiry",
      success: "I've received your inquiry. Thanks for telling me about your project.",
      error: "Your inquiry couldn't be sent. Please try again.",
      labels: {
        name: "Name",
        email: "Email",
        company: "Company",
        service: "Service of interest",
        message: "What do you need to solve?",
      },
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
];
