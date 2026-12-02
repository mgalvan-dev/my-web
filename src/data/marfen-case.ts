export interface MarfenCaseFeature {
  title: string;
  body: string;
}

export interface MarfenCaseEngineeringItem {
  title: string;
  body: string;
}

export interface MarfenCaseMetadata {
  title: string;
  description: string;
}

export interface MarfenCaseContent {
  metadata: MarfenCaseMetadata;
  eyebrow: string;
  title: string;
  subtitle: string;
  introduction: string;
  contextTitle: string;
  context: string[];
  solutionTitle: string;
  solution: string[];
  featuresTitle: string;
  features: MarfenCaseFeature[];
  experienceTitle: string;
  experience: string[];
  engineeringTitle: string;
  engineering: MarfenCaseEngineeringItem[];
  demoNotice: string;
  officialCta: string;
  contactCta: string;
  backCta: string;
}

export const marfenCase = {
  es: {
    metadata: {
      title: "Marfen: caso de estudio de software para comercios | mgalvan.dev",
      description:
        "Marfen reúne ventas, stock, caja y reportes para comercios. Caso de estudio de un producto propio: capacidades, experiencia y arquitectura documentada.",
    },
    eyebrow: "Producto propio · En producción",
    title: "Marfen",
    subtitle: "Gestión para comercios, en un mismo lugar.",
    introduction:
      "Marfen reúne ventas, stock, caja y reportes para acompañar las tareas cotidianas de un comercio. Es un producto propio diseñado y desarrollado por mgalvan.dev.",
    contextTitle: "La operación necesita información conectada.",
    context: [
      "Una venta, una actualización de stock y un movimiento de caja forman parte de la misma operación. Cuando esa información se consulta en lugares distintos, entender el estado del negocio requiere reunirla.",
      "Marfen parte de esa necesidad: concentrar la gestión diaria en un mismo lugar para que la información acompañe la operación y no la interrumpa.",
    ],
    solutionTitle: "Una herramienta para el trabajo de todos los días.",
    solution: [
      "Marfen reúne funciones de gestión comercial en una plataforma. Permite registrar ventas, consultar productos y existencias, trabajar con caja y revisar información del negocio.",
      "El producto está pensado para comercios que necesitan operar con agilidad y, al mismo tiempo, conservar una lectura clara de sus movimientos.",
    ],
    featuresTitle: "Capacidades",
    features: [
      {
        title: "Punto de venta",
        body: "Búsqueda de productos por nombre, SKU o código de barras para armar la venta y avanzar al cobro.",
      },
      {
        title: "Productos y stock",
        body: "Organización de productos y existencias, con el detalle necesario para saber qué hay disponible.",
      },
      {
        title: "Caja y cobros",
        body: "Medios de pago configurables y movimientos de caja para seguir la operación del día.",
      },
      {
        title: "Compras y proveedores",
        body: "Registro de compras y consulta de proveedores dentro del mismo circuito de gestión.",
      },
      {
        title: "Clientes y cuentas",
        body: "Registro de clientes y seguimiento de los movimientos de sus cuentas.",
      },
      {
        title: "Reportes y sucursales",
        body: "Consulta de reportes de rentabilidad y gestión por sucursal para leer el negocio en conjunto.",
      },
    ],
    experienceTitle: "De la venta a la información.",
    experience: [
      "El flujo de venta reúne la selección de productos, las cantidades y el cobro. La consulta de stock acompaña ese recorrido con la información disponible en el momento.",
      "Los reportes permiten consultar ventas, costos y resultados del período. Las capturas de esta sección muestran pantallas del producto con datos de demostración.",
    ],
    engineeringTitle: "Decisiones detrás del producto.",
    engineering: [
      {
        title: "Un recorrido explícito para cada solicitud",
        body: "La arquitectura documentada describe un camino claro entre interfaz, acciones de servidor, servicios, repositorios y base de datos. Las acciones validan entradas y vuelven a comprobar permisos antes de ejecutar reglas de negocio.",
      },
      {
        title: "La organización como límite de acceso",
        body: "La documentación del dominio y de la arquitectura describe la organización como límite entre comercios. Las consultas se acotan por organización y las claves compuestas acotan las referencias entre cuentas distintas.",
      },
      {
        title: "Sucursales con contexto propio",
        body: "Cada sucursal mantiene su propio contexto operativo: existencias, precios y caja. El catálogo y los datos de clientes se comparten a nivel de organización, mientras el stock y los precios responden a la sucursal.",
      },
      {
        title: "Reglas de negocio en una capa de servicios",
        body: "Los servicios concentran reglas y transacciones; los repositorios resuelven el acceso a datos. La documentación también describe actualizaciones atómicas de stock, costos históricos en las ventas e idempotencia en el cobro.",
      },
      {
        title: "Tecnologías documentadas",
        body: "La aplicación se apoya en Next.js con App Router, React, TypeScript, PostgreSQL y Drizzle ORM. El código de negocio se organiza por funcionalidad, con las rutas separadas de la lógica de cada dominio.",
      },
      {
        title: "Pruebas en distintas capas",
        body: "La documentación describe pruebas unitarias y de componentes, pruebas de integración con PostgreSQL y recorridos de extremo a extremo. También identifica límites de cobertura y casos de integración pendientes; no es una verificación nueva de toda la suite.",
      },
    ],
    demoNotice:
      "Las imágenes de este caso provienen de un entorno de demostración aislado y usan datos sintéticos. No constituyen métricas de clientes, resultados comerciales ni una verificación independiente de cada regla del sistema. La arquitectura se describe según la documentación del proyecto.",
    officialCta: "Visitar marfen.com.ar",
    contactCta: "Hablemos de tu proyecto",
    backCta: "Volver a trabajos",
  },
  en: {
    metadata: {
      title: "Marfen case study: retail management software | mgalvan.dev",
      description:
        "Marfen brings sales, inventory, cash management and reporting together for retail businesses. A case study of an own product: capabilities, experience and documented architecture.",
    },
    eyebrow: "Our product · Live",
    title: "Marfen",
    subtitle: "Retail management in one place.",
    introduction:
      "Marfen brings sales, inventory, cash management and reporting together for everyday retail operations. It is a product designed and developed by mgalvan.dev.",
    contextTitle: "A business needs connected information.",
    context: [
      "A sale, an inventory update and a cash movement are parts of the same operation. When that information lives in separate places, understanding the state of the business requires bringing it together.",
      "Marfen starts from that need: keeping daily management in one place so information can follow the operation instead of interrupting it.",
    ],
    solutionTitle: "A tool for everyday work.",
    solution: [
      "Marfen brings retail management functions into one platform. It supports recording sales, checking products and inventory, managing cash and reviewing business information.",
      "The product is built for businesses that need to move quickly while keeping a clear view of their activity.",
    ],
    featuresTitle: "Capabilities",
    features: [
      {
        title: "Point of sale",
        body: "Find products by name, SKU or barcode to build a sale and move on to payment.",
      },
      {
        title: "Products and inventory",
        body: "Organize products and stock, with the detail needed to know what is available.",
      },
      {
        title: "Cash and payments",
        body: "Configurable payment methods and cash movements to follow the day's operation.",
      },
      {
        title: "Purchases and suppliers",
        body: "Record purchases and access supplier information within the same management flow.",
      },
      {
        title: "Customers and accounts",
        body: "Keep customer records and follow the movements on their accounts.",
      },
      {
        title: "Reporting and locations",
        body: "Review profitability reports and manage multiple locations to read the business as a whole.",
      },
    ],
    experienceTitle: "From a sale to the bigger picture.",
    experience: [
      "The sales flow brings together product selection, quantities and payment. Inventory checks support that journey with the information available at the time.",
      "Reports provide a view of sales, costs and results for a selected period. The screenshots in this section show product screens with demonstration data.",
    ],
    engineeringTitle: "Decisions behind the product.",
    engineering: [
      {
        title: "An explicit path for every request",
        body: "The documented architecture describes a clear path from the interface to server actions, services, repositories and the database. Actions validate input and re-check permissions before business rules run.",
      },
      {
        title: "The organization as an access boundary",
        body: "The domain and architecture documentation describe the organization as the boundary between businesses. Queries are scoped to an organization and composite keys limit references across separate accounts.",
      },
      {
        title: "Branches with their own context",
        body: "Each branch keeps its own operational context, including inventory, prices and cash. Catalog and customer data are shared at the organization level, while stock and prices belong to the branch.",
      },
      {
        title: "Business rules in a service layer",
        body: "Services hold business rules and transactions, while repositories handle data access. The documentation also describes atomic inventory updates, historical cost snapshots on sales and checkout idempotency.",
      },
      {
        title: "Documented technology choices",
        body: "The application uses Next.js with the App Router, React, TypeScript, PostgreSQL and Drizzle ORM. Business code is organized by feature, with routes kept separate from each domain's logic.",
      },
      {
        title: "Testing across layers",
        body: "The documentation describes unit and component tests, PostgreSQL integration tests and end-to-end flows. It also records coverage limits and outstanding integration cases; this is not a fresh verification of the full suite.",
      },
    ],
    demoNotice:
      "The images in this case study come from an isolated demonstration environment and use synthetic data. They are not customer metrics, commercial results or an independent verification of every system rule. The architecture is described according to the project documentation.",
    officialCta: "Visit marfen.com.ar",
    contactCta: "Discuss your project",
    backCta: "Back to work",
  },
} satisfies Record<"es" | "en", MarfenCaseContent>;
