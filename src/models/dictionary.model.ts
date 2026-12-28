import type { CONTACT_SERVICE_IDS, SERVICE_IDS } from "../data/service-ids.mjs";

export type Locale = "en" | "es";

export type ServiceId = (typeof SERVICE_IDS)[number];

export type ContactServiceId = (typeof CONTACT_SERVICE_IDS)[number];

export interface OutcomeItem {
  title: string;
  description: string;
}

export interface ServiceItem {
  id: ServiceId;
  title: string;
  description: string;
  signal: string;
  example: string;
  cta: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export type ProjectContext =
  | "own-product"
  | "dam-squad"
  | "professional-experience";

export type ProjectStatus = "live" | "in-development";

export interface SelectedWorkLabels {
  contexts: Record<ProjectContext, string>;
  statuses: Record<ProjectStatus, string>;
}

export interface SelectedWorkItem {
  url?: string;
  linkLabel?: string;
  name: string;
  category: string;
  context: ProjectContext;
  status?: ProjectStatus;
  title: string;
  description: string;
  role: string;
  tags: string[];
  image?: string;
  imageAlt?: string;
}

export interface MarfenCaseContent {
  eyebrow: string;
  title: string;
  body: string[];
  proof: string[];
  cta: string;
  url: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ContactValidationMessages {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
}

export interface ContactFormContent {
  nameLabel: string;
  emailLabel: string;
  companyLabel: string;
  serviceLabel: string;
  messageLabel: string;
  optionalSuffix: string;
  serviceEmptyOption: string;
  unsureOption: string;
  privacyNotice: string;
  submitLabel: string;
  sendingLabel: string;
  successMessage: string;
  errorMessage: string;
  errorAlternative: string;
  validation: ContactValidationMessages;
}

export interface Dictionary {
  metadata: {
    title: string;
    description: string;
    ogImageAlt: string;
  };
  navigation: {
    services: string;
    projects: string;
    products: string;
    articles: string;
    about: string;
    contact: string;
    languageLabel: string;
    menuLabel: string;
    skipLink: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    trust: string;
  };
  outcomes: {
    title: string;
    items: OutcomeItem[];
  };
  services: {
    title: string;
    labels: {
      signal: string;
      example: string;
    };
    items: ServiceItem[];
    cta: string;
  };
  projects: {
    title: string;
    intro: string;
    labels: SelectedWorkLabels;
    items: SelectedWorkItem[];
  };
  products: {
    title: string;
    marfen: MarfenCaseContent;
  };
  process: {
    title: string;
    steps: ProcessStep[];
  };
  about: {
    title: string;
    paragraphs: string[];
    primaryCta: string;
    socialLabels: Record<"github" | "linkedin" | "x", string>;
    experienceTitle: string;
    experience: {
      organization: string;
      role: string;
      period: string;
      description: string;
      type: "employment" | "own-product";
    }[];
  };
  faq: {
    title: string;
    items: FaqItem[];
  };
  contact: {
    title: string;
    text: string;
    emailLabel: string;
    whatsappLabel: string;
    whatsappMessage: string;
    form: ContactFormContent;
  };
  footer: {
    title: string;
    role: string;
    emailLabel: string;
    copyright: string;
    navigationLabel: string;
  };
  home: {
    heroContext: string;
    navLabel: string;
    connect: string;
    marfen: {
      description: string;
      caseLabel: string;
      siteLabel: string;
      synthetic: string;
      lensLabel: string;
      skipLabel: string;
      stepsLabel: string;
      mobileAlt: string;
      steps: { title: string; text: string; alt: string }[];
    };
    engineering: {
      title: string;
      intro: string;
      items: Record<"web" | "software" | "automation" | "ai", { title: string; text: string }>;
      noteTitle: string;
      note: string;
      approachLabel: string;
      approachIntro: string;
    };
    articles: {
      title: string;
      emptyTitle: string;
      emptyText: string;
      readMore: string;
    };
    cvSubject: string;
  };
  blog: {
    indexTitle: string;
    indexDescription: string;
    emptyTitle: string;
    emptyText: string;
    homeLink: string;
    readArticle: string;
    readingTime: string;
    published: string;
    updated: string;
    tableOfContents: string;
    moreArticles: string;
    translation: string;
    categories: Record<"software-engineering" | "product-building" | "applied-ai" | "professional-career", string>;
  };
}
