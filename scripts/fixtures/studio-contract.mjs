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

export const BLOG_ROUTES = [
  { id: "blog-en", path: "/blog/", file: "blog/index.html", lang: "en" },
  { id: "blog-es", path: "/es/blog/", file: "es/blog/index.html", lang: "es" },
];
export const PUBLIC_ROUTES = [...HOME_ROUTES, ...CASE_ROUTES, ...BLOG_ROUTES];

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
