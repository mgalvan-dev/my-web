import { createHash } from "node:crypto";
import { z } from "astro/zod";

import { CONTACT_SERVICE_IDS } from "../data/service-ids.mjs";

export const CONTACT_LIMITS = Object.freeze({
  name: Object.freeze({ min: 2, max: 100 }),
  email: Object.freeze({ max: 254 }),
  company: Object.freeze({ max: 120 }),
  message: Object.freeze({ min: 10, max: 2000 }),
});

export const VALIDATION_MESSAGES = Object.freeze({
  es: Object.freeze({
    name: "Ingresá tu nombre (entre 2 y 100 caracteres).",
    email: "Ingresá un correo electrónico válido.",
    company: "La empresa puede tener hasta 120 caracteres.",
    service: "Seleccioná una opción válida.",
    message: "Contame un poco más (entre 10 y 2000 caracteres).",
    submissionId: "No se pudo enviar tu consulta. Intentá nuevamente.",
  }),
  en: Object.freeze({
    name: "Enter your name (2–100 characters).",
    email: "Enter a valid email address.",
    company: "Company can be up to 120 characters.",
    service: "Select a valid option.",
    message: "Tell me a bit more (10–2,000 characters).",
    submissionId: "Your inquiry couldn't be sent. Please try again.",
  }),
});

export const SERVICE_LABELS = Object.freeze({
  web: Object.freeze({ es: "Desarrollo web", en: "Web development" }),
  automation: Object.freeze({ es: "Automatización e integraciones", en: "Automation and integrations" }),
  software: Object.freeze({ es: "Software a medida", en: "Custom software" }),
  ai: Object.freeze({ es: "Inteligencia artificial aplicada", en: "Applied artificial intelligence" }),
  maintenance: Object.freeze({ es: "Mantenimiento y evolución", en: "Maintenance and evolution" }),
  partnership: Object.freeze({ es: "Colaboraciones tecnológicas", en: "Development partnerships" }),
  networking: Object.freeze({ es: "Conversación profesional", en: "Professional conversation" }),
  opportunity: Object.freeze({ es: "Oportunidad profesional", en: "Professional opportunity" }),
  collaboration: Object.freeze({ es: "Propuesta de colaboración", en: "Collaboration proposal" }),
  product_feedback: Object.freeze({ es: "Comentarios sobre un producto", en: "Product feedback" }),
  unsure: Object.freeze({ es: "Otro / todavía no lo sé", en: "Something else / not sure yet" }),
});

const EMAIL_LABELS = Object.freeze({
  es: Object.freeze({
    name: "Nombre",
    email: "Correo electrónico",
    company: "Empresa",
    service: "Motivo de contacto",
    message: "Mensaje",
    subject: "Nueva consulta desde mgalvan.dev",
    subjectWithService: "Nueva consulta",
  }),
  en: Object.freeze({
    name: "Name",
    email: "Email",
    company: "Company",
    service: "Reason for reaching out",
    message: "Message",
    subject: "New inquiry from mgalvan.dev",
    subjectWithService: "New inquiry",
  }),
});

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const emailFormat = z.email();
const formText = z.string().max(20000).nullable().optional();
const text = (value) => (typeof value === "string" ? value.trim() : "");

export function isHoneypotSubmission(input) {
  return typeof input?.website === "string" && input.website.trim().length > 0;
}

export function findInvalidContactFields(input) {
  const name = text(input.name);
  const email = text(input.email);
  const company = text(input.company);
  const service = text(input.service);
  const message = text(input.message);
  const invalid = [];

  if (name.length < CONTACT_LIMITS.name.min || name.length > CONTACT_LIMITS.name.max) invalid.push("name");
  if (email.length > CONTACT_LIMITS.email.max || !emailFormat.safeParse(email).success) invalid.push("email");
  if (company.length > CONTACT_LIMITS.company.max) invalid.push("company");
  if (service && !CONTACT_SERVICE_IDS.includes(service)) invalid.push("service");
  if (message.length < CONTACT_LIMITS.message.min || message.length > CONTACT_LIMITS.message.max) invalid.push("message");
  if (!UUID_PATTERN.test(text(input.submissionId))) invalid.push("submissionId");

  return invalid;
}

export const contactInputSchema = z
  .object({
    name: formText,
    email: formText,
    company: formText,
    service: formText,
    message: formText,
    locale: z.enum(["en", "es"]),
    website: formText,
    submissionId: formText,
  })
  .strict()
  .superRefine((input, context) => {
    const messages = VALIDATION_MESSAGES[input.locale] ?? VALIDATION_MESSAGES.es;
    for (const field of findInvalidContactFields(input)) {
      context.addIssue({ code: "custom", path: [field], message: messages[field] });
    }
  })
  .transform((input) => ({
    name: text(input.name),
    email: text(input.email),
    company: text(input.company) || undefined,
    service: text(input.service) || undefined,
    message: text(input.message),
    locale: input.locale,
    website: input.website ?? undefined,
    submissionId: text(input.submissionId).toLowerCase(),
  }));

function escapeHtml(value) {
  return (value ?? "").replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[character] ?? character,
  );
}

export function buildContactEmail(contact) {
  const labels = EMAIL_LABELS[contact.locale];
  const serviceLabel = contact.service ? SERVICE_LABELS[contact.service][contact.locale] : undefined;
  const rows = [
    [labels.name, contact.name],
    [labels.email, contact.email],
    ...(contact.company ? [[labels.company, contact.company]] : []),
    ...(serviceLabel ? [[labels.service, serviceLabel]] : []),
    [labels.message, contact.message],
  ];

  return {
    subject: serviceLabel ? `${labels.subjectWithService}: ${serviceLabel}` : labels.subject,
    html: rows
      .map(([label, value]) => `<p><strong>${escapeHtml(label)}</strong><br>${escapeHtml(value)}</p>`)
      .join(""),
    text: rows.map(([label, value]) => `${label}: ${value}`).join("\n\n"),
  };
}

export function buildIdempotencyKey(contact) {
  const fingerprint = JSON.stringify([
    contact.submissionId,
    contact.locale,
    contact.name,
    contact.email,
    contact.company ?? "",
    contact.service ?? "",
    contact.message,
  ]);
  return `contact/${createHash("sha256").update(fingerprint).digest("hex")}`;
}

export function buildSendRequest(contact, { from, to }) {
  return {
    payload: {
      from,
      to: [to],
      replyTo: contact.email,
      ...buildContactEmail(contact),
    },
    options: {
      idempotencyKey: buildIdempotencyKey(contact),
    },
  };
}
