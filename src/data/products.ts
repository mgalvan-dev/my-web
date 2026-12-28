import type { Locale } from "../models/dictionary.model";
import { getRoute } from "./routes.mjs";

export type ProductStatus = "live" | "in-development";

export interface ProductLocaleContent {
  title: string;
  category: string;
  description: string;
  metadata: {
    title: string;
    description: string;
    ogImageAlt: string;
  };
  images: {
    screenshots: {
      base: string;
      width: number;
      height: number;
      alt: string;
      label: string;
    }[];
    mobile: {
      src: string;
      srcset: string;
      width: number;
      height: number;
      alt: string;
      label: string;
    };
  };
  links: {
    websiteLabel: string;
    caseStudyLabel: string;
  };
}

export interface Product {
  id: string;
  ownership: "own-product";
  status: ProductStatus;
  featured: boolean;
  caseStudyPath?: Partial<Record<Locale, string>>;
  website: string;
  locales: Record<Locale, ProductLocaleContent>;
}

export const products = [
  {
    id: "marfen",
    ownership: "own-product",
    status: "live",
    featured: true,
    caseStudyPath: {
      es: getRoute("marfen", "es").path,
      en: getRoute("marfen", "en").path,
    },
    website: "https://marfen.com.ar/",
    locales: {
      es: {
        title: "Marfen",
        category: "Gestión para comercios",
        description: "Un producto propio que reúne ventas, stock, caja y reportes para el trabajo diario de un comercio.",
        metadata: {
          title: "Marfen: caso de estudio de software para comercios | mgalvan.dev",
          description: "Marfen reúne ventas, stock, caja y reportes para comercios. Un caso de estudio de producto propio, decisiones de producto y arquitectura documentada.",
          ogImageAlt: "Marfen, caso de estudio de gestión para comercios con una interfaz real del producto",
        },
        images: {
          screenshots: [
            { base: "/studio/marfen-pos", width: 2880, height: 1800, alt: "Punto de venta de Marfen con datos de demostración", label: "Punto de venta" },
            { base: "/studio/marfen-inventory", width: 2880, height: 2114, alt: "Consulta de inventario de Marfen con datos de demostración", label: "Inventario" },
            { base: "/studio/marfen-report", width: 2880, height: 1800, alt: "Reporte de Marfen con datos de demostración", label: "Reportes" },
          ],
          mobile: {
            src: "/studio/marfen-mobile-390.webp",
            srcset: "/studio/marfen-mobile-390.webp 390w, /studio/marfen-mobile.webp 780w",
            width: 780,
            height: 1688,
            alt: "Interfaz móvil de Marfen con datos de demostración",
            label: "Vista móvil",
          },
        },
        links: {
          websiteLabel: "Visitar marfen.com.ar",
          caseStudyLabel: "Ver caso de estudio",
        },
      },
      en: {
        title: "Marfen",
        category: "Retail management",
        description: "A product I build that brings sales, inventory, cash management and reporting into one place for everyday retail work.",
        metadata: {
          title: "Marfen case study: retail management software | mgalvan.dev",
          description: "Marfen brings sales, inventory, cash management and reporting together for retail businesses. A case study of product decisions and documented architecture.",
          ogImageAlt: "Marfen retail management case study with a real product interface",
        },
        images: {
          screenshots: [
            { base: "/studio/marfen-pos", width: 2880, height: 1800, alt: "Marfen point of sale with demonstration data", label: "Point of sale" },
            { base: "/studio/marfen-inventory", width: 2880, height: 2114, alt: "Marfen inventory view with demonstration data", label: "Inventory" },
            { base: "/studio/marfen-report", width: 2880, height: 1800, alt: "Marfen report with demonstration data", label: "Reports" },
          ],
          mobile: {
            src: "/studio/marfen-mobile-390.webp",
            srcset: "/studio/marfen-mobile-390.webp 390w, /studio/marfen-mobile.webp 780w",
            width: 780,
            height: 1688,
            alt: "Marfen mobile interface with demonstration data",
            label: "Mobile view",
          },
        },
        links: {
          websiteLabel: "Visit marfen.com.ar",
          caseStudyLabel: "View case study",
        },
      },
    },
  },
] satisfies readonly Product[];

export const getProduct = (id: Product["id"]): Product => {
  const product = products.find((candidate) => candidate.id === id);
  if (!product) throw new Error(`Unknown product: ${id}`);
  return product;
};
