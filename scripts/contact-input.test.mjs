import assert from "node:assert/strict";
import test from "node:test";

import {
  buildContactEmail,
  buildIdempotencyKey,
  buildSendRequest,
  contactInputSchema,
  isHoneypotSubmission,
} from "../src/actions/contact-input.mjs";

const validInput = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  company: "",
  service: "",
  message: "Necesito automatizar la carga de pedidos.",
  locale: "es",
  website: "",
  submissionId: "3f1c2a7e-8b4d-4c1a-9e2f-6d5b4a3c2b1a",
};

const parse = (overrides = {}) => contactInputSchema.safeParse({ ...validInput, ...overrides });
const issueFor = (result, field) => result.error?.issues.find(({ path }) => path[0] === field);

test("a complete inquiry is accepted and normalized", () => {
  const result = parse({ name: "  Ada  ", message: "  Necesito un sitio web nuevo.  ", company: "  Acme  " });
  assert.equal(result.success, true);
  assert.deepEqual(result.data, {
    name: "Ada",
    email: "ada@example.com",
    company: "Acme",
    service: undefined,
    message: "Necesito un sitio web nuevo.",
    locale: "es",
    website: "",
    submissionId: "3f1c2a7e-8b4d-4c1a-9e2f-6d5b4a3c2b1a",
  });
});

test("optional fields may be omitted entirely", () => {
  const { company: _company, service: _service, website: _website, ...required } = validInput;
  assert.equal(contactInputSchema.safeParse(required).success, true);
});

test("name must have between 2 and 100 characters after trimming", () => {
  assert.equal(parse({ name: "Al" }).success, true);
  assert.equal(parse({ name: "a".repeat(100) }).success, true);
  for (const name of [" A ", "", null, "a".repeat(101)]) {
    assert.ok(issueFor(parse({ name }), "name"), JSON.stringify(name));
  }
});

test("email must be valid and at most 254 characters", () => {
  assert.equal(parse({ email: "  ada@example.com " }).data.email, "ada@example.com");
  for (const email of ["", "not-an-email", "ada@", `${"x".repeat(250)}@a.com`]) {
    assert.ok(issueFor(parse({ email }), "email"), email);
  }
});

test("company is optional and limited to 120 characters", () => {
  assert.equal(parse({ company: "c".repeat(120) }).success, true);
  assert.ok(issueFor(parse({ company: "c".repeat(121) }), "company"));
});

test("contact accepts professional topics and historical service ids, and rejects unknown values", () => {
  for (const service of ["web", "automation", "software", "ai", "maintenance", "partnership", "networking", "opportunity", "collaboration", "product_feedback", "unsure"]) {
    assert.equal(parse({ service }).data?.service, service);
  }
  for (const service of ["custom-software", "website", "automation-ai", "pricing"]) {
    assert.ok(issueFor(parse({ service }), "service"), service);
  }
});

test("message must have between 10 and 2000 characters after trimming", () => {
  assert.equal(parse({ message: "0123456789" }).success, true);
  assert.equal(parse({ message: "m".repeat(2000) }).success, true);
  for (const message of ["   short   ", "", "m".repeat(2001)]) {
    assert.ok(issueFor(parse({ message }), "message"), message.slice(0, 20));
  }
});

test("each submission needs a UUID so retries can be deduplicated", () => {
  for (const submissionId of ["", "not-a-uuid", null]) {
    assert.ok(issueFor(parse({ submissionId }), "submissionId"), String(submissionId));
  }
});

test("validation messages follow the inquiry locale", () => {
  const spanish = parse({ name: "", email: "x", message: "corto" });
  assert.deepEqual(
    spanish.error.issues.map(({ path, message }) => [path[0], message]),
    [
      ["name", "Ingresá tu nombre (entre 2 y 100 caracteres)."],
      ["email", "Ingresá un correo electrónico válido."],
      ["message", "Contame un poco más (entre 10 y 2000 caracteres)."],
    ],
  );
  const english = parse({ locale: "en", service: "pricing" });
  assert.equal(issueFor(english, "service").message, "Select a valid option.");
});

test("unknown fields and unsupported locales are rejected", () => {
  assert.equal(parse({ projectType: "website" }).success, false);
  assert.equal(parse({ budget: "1000" }).success, false);
  assert.equal(parse({ locale: "pt" }).success, false);
});

test("a long honeypot value still parses so bots get the silent success path", () => {
  const result = parse({ website: "x".repeat(500) });
  assert.equal(result.success, true);
  assert.equal(isHoneypotSubmission(result.data), true);
});

test("the honeypot is only triggered by a non-blank value", () => {
  assert.equal(isHoneypotSubmission({ website: "" }), false);
  assert.equal(isHoneypotSubmission({ website: "   " }), false);
  assert.equal(isHoneypotSubmission({ website: undefined }), false);
  assert.equal(isHoneypotSubmission({ website: " bot " }), true);
});

const contact = (overrides = {}) => parse(overrides).data;

test("the email escapes HTML and lists only the fields that were provided", () => {
  const email = buildContactEmail(
    contact({
      locale: "en",
      name: "Ada <Lovelace>",
      email: "ada+co@example.com",
      company: "Acme & Co",
      service: "automation",
      message: "<script>alert('x')</script> please",
    }),
  );
  assert.equal(email.subject, "New inquiry: Automation and integrations");
  assert.match(email.html, /<strong>Name<\/strong><br>Ada &lt;Lovelace&gt;/);
  assert.match(email.html, /<strong>Email<\/strong><br>ada\+co@example\.com/);
  assert.match(email.html, /<strong>Company<\/strong><br>Acme &amp; Co/);
  assert.match(email.html, /<strong>Reason for reaching out<\/strong><br>Automation and integrations/);
  assert.match(email.html, /&lt;script&gt;alert\(&#39;x&#39;\)&lt;\/script&gt;/);
  assert.doesNotMatch(email.html, /<script>/);
  assert.match(email.text, /Company: Acme & Co/);

  const minimal = buildContactEmail(contact());
  assert.equal(minimal.subject, "Nueva consulta desde mgalvan.dev");
  assert.doesNotMatch(minimal.html, /Empresa|Motivo de contacto/);
  assert.match(minimal.html, /<strong>Correo electrónico<\/strong>/);
  assert.match(minimal.text, /Mensaje: Necesito automatizar la carga de pedidos\./);
});

test("the idempotency key repeats for an identical retry and changes with the content", () => {
  const base = buildIdempotencyKey(contact());
  assert.match(base, /^contact\/[0-9a-f]{64}$/);
  assert.equal(buildIdempotencyKey(contact()), base);
  assert.notEqual(buildIdempotencyKey(contact({ message: "Necesito automatizar la carga de stock." })), base);
  assert.notEqual(
    buildIdempotencyKey(contact({ submissionId: "9a8b7c6d-5e4f-4a3b-8c2d-1e0f9a8b7c6d" })),
    base,
  );
});

test("the send request replies to the lead and carries the idempotency key", () => {
  const inquiry = contact({ service: "web" });
  const { payload, options } = buildSendRequest(inquiry, { from: "Web <web@example.com>", to: "inbox@example.com" });
  assert.equal(payload.from, "Web <web@example.com>");
  assert.deepEqual(payload.to, ["inbox@example.com"]);
  assert.equal(payload.replyTo, "ada@example.com");
  assert.equal(payload.subject, "Nueva consulta: Desarrollo web");
  assert.equal(options.idempotencyKey, buildIdempotencyKey(inquiry));
});

test("the partnership service is accepted, labelled in both languages and keeps the other ids valid", () => {
  assert.equal(parse({ service: "partnership" }).data?.service, "partnership");
  const spanish = buildContactEmail({ ...validInput, service: "partnership" });
  assert.equal(spanish.subject, "Nueva consulta: Colaboraciones tecnológicas");
  const english = buildContactEmail({ ...validInput, locale: "en", service: "partnership" });
  assert.equal(english.subject, "New inquiry: Development partnerships");
  for (const service of ["web", "automation", "software", "ai", "maintenance", "unsure"]) {
    assert.equal(parse({ service }).success, true, service);
  }
});
