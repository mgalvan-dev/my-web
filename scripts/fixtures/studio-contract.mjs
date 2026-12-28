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
  /Helmcode|Red SOS|Iúnigo|San Cristóbal Seguros/i,
];
