import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("..", import.meta.url);
const read = (path) => readFile(new URL(path, root), "utf8");
const contactInputImport = /import\s*\{\s*buildSendRequest\s*,\s*contactInputSchema\s*,\s*isHoneypotSubmission\s*,?\s*\}\s*from\s*"\.\/contact-input\.mjs"/;
const buildContactRequest = /buildSendRequest\s*\(\s*input\s*,\s*\{\s*from\s*,\s*to\s*:\s*CONTACT_EMAIL_ADDRESS\s*,?\s*\}\s*\)/;
const listFiles = async (directory) => {
  const entries = await readdir(new URL(directory, root), { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((entry) => {
      const path = `${directory}/${entry.name}`;
      return entry.isDirectory() ? listFiles(path) : [path];
    }),
  );
  return nested.flat();
};

const formControl = (source, name) => {
  const match = source.match(new RegExp(`<(?:input|textarea|select)\\b[^>]*\\bname="${name}"[^>]*>`));
  assert.ok(match, `${name} must have a form control`);
  return match[0];
};

const submitHandler = (source) => {
  const start = source.indexOf('form.addEventListener("submit"');
  assert.ok(start >= 0, "ContactCta must register a submit handler");
  return source.slice(start);
};

test("the contact Action validates with the shared schema and short-circuits the honeypot", async () => {
  const action = await read("src/actions/index.ts");
  assert.match(action, /import \{ ActionError, defineAction \} from "astro:actions"/);
  assert.match(action, /import \{ Resend \} from "resend"/);
  assert.match(action, contactInputImport);
  assert.match(action, /contact:\s*defineAction\(\{\s*accept:\s*"form",\s*input:\s*contactInputSchema/);

  const honeypot = action.indexOf("if (isHoneypotSubmission(input))");
  const apiKey = action.indexOf("import.meta.env.RESEND_API_KEY");
  const client = action.indexOf("new Resend(");
  assert.ok(honeypot >= 0 && honeypot < apiKey && apiKey < client);
  assert.match(action.slice(honeypot, apiKey), /return \{ ok: true \}/);
});

test("the Action sends through Resend with the reply-to and idempotency options", async () => {
  const action = await read("src/actions/index.ts");
  assert.match(action, /import\.meta\.env\.RESEND_FROM_EMAIL/);
  assert.match(action, buildContactRequest);
  assert.match(action, /resend\.emails\.send\(payload, options\)/);
  assert.match(action, /code:\s*"INTERNAL_SERVER_ERROR"/);
  assert.doesNotMatch(action, /code:\s*"BAD_REQUEST"/);
  assert.doesNotMatch(action, /https?:\/\/[^"]*resend|\bfetch\s*\(|PUBLIC_/);
  const logs = [...action.matchAll(/console\.error\(([^;]+)\);/g)].map(([, args]) => args);
  assert.equal(logs.length, 2);
  for (const args of logs) assert.doesNotMatch(args, /input|payload|email|message|name:\s*input/);
});

test("contact Action source contracts tolerate formatting without accepting missing dependencies or arguments", () => {
  for (const source of [
    'import { buildSendRequest, contactInputSchema, isHoneypotSubmission } from "./contact-input.mjs"',
    'import {\n  buildSendRequest,\n  contactInputSchema,\n  isHoneypotSubmission,\n} from "./contact-input.mjs"',
  ]) assert.match(source, contactInputImport);
  assert.doesNotMatch('import { buildSendRequest, contactInputSchema } from "./contact-input.mjs"', contactInputImport);
  assert.doesNotMatch('import { buildSendRequest, contactInputSchema, isHoneypotSubmission } from "./other.mjs"', contactInputImport);
  for (const source of [
    "buildSendRequest(input, { from, to: CONTACT_EMAIL_ADDRESS })",
    "buildSendRequest(input, {\n  from,\n  to: CONTACT_EMAIL_ADDRESS,\n})",
  ]) assert.match(source, buildContactRequest);
  assert.doesNotMatch("buildSendRequest(input, { from })", buildContactRequest);
  assert.doesNotMatch("buildSendRequest(input, { from, to: other })", buildContactRequest);
});

test("only the Action reads mail credentials or talks to the network", async () => {
  const sources = (await listFiles("src")).filter((path) => /\.(?:astro|[cm]?[jt]s)$/.test(path));
  assert.ok(sources.length > 20);
  for (const path of sources) {
    const source = await read(path);
    if (path !== "src/actions/index.ts") {
      assert.doesNotMatch(source, /RESEND_API_KEY|RESEND_FROM_EMAIL|from "resend"/, path);
    }
    assert.doesNotMatch(source, /\bfetch\s*\(|https?:\/\/(?:api\.)?resend\.com|XMLHttpRequest/, path);
    assert.doesNotMatch(source, /\bServerIsland\b|server:\s*defer/, path);
  }
});

test("contact secrets stay on the server and no manual endpoint exists", async () => {
  for (const path of [
    "src/components/contact-cta/contact-cta.astro",
    "src/layouts/Layout.astro",
    "src/pages/index.astro",
    "src/pages/es/index.astro",
    "src/actions/contact-input.mjs",
  ]) {
    const source = await read(path);
    assert.doesNotMatch(source, /RESEND_API_KEY|RESEND_FROM_EMAIL/, path);
    assert.doesNotMatch(source, /\/api\/contact/, path);
  }
});

test("the form exposes the approved fields with labels, limits and requiredness", async () => {
  const source = await read("src/components/contact-cta/contact-cta.astro");
  assert.match(source, /<form\b[^>]*\bid="contact-form"[^>]*\bnovalidate/);
  assert.match(source, /<form\b[^>]*\bmethod="post"[^>]*\bnovalidate/);
  assert.doesNotMatch(source, /<form\b[^>]*\baction=/);
  assert.doesNotMatch(source, /<form\b[^>]*\bmethod="get"/);
  assert.match(source, /<noscript>[\s\S]*?requires JavaScript|necesita JavaScript[\s\S]*?<\/noscript>/);
  assert.match(source, /#contact-form \{ display: none; \}/);

  const expected = {
    name: { required: true, min: "CONTACT_LIMITS.name.min", max: "CONTACT_LIMITS.name.max" },
    email: { required: true, max: "CONTACT_LIMITS.email.max" },
    company: { required: false, max: "CONTACT_LIMITS.company.max" },
    service: { required: false },
    message: { required: true, min: "CONTACT_LIMITS.message.min", max: "CONTACT_LIMITS.message.max" },
  };
  for (const [field, rules] of Object.entries(expected)) {
    const control = formControl(source, field);
    assert.match(control, new RegExp(`\\bid="${field}"`));
    assert.match(source, new RegExp(`<label class=\\{styles\\.label\\} for="${field}">`));
    assert.match(source, new RegExp(`data-field-error="${field}"`));
    assert.match(control, /data-validation-message=\{form\.validation\./);
    assert.equal(/\brequired\b/.test(control), rules.required, `${field} requiredness`);
    if (rules.min) assert.ok(control.includes(`minlength={${rules.min}}`), `${field} minlength`);
    if (rules.max) assert.ok(control.includes(`maxlength={${rules.max}}`), `${field} maxlength`);
  }
  assert.match(formControl(source, "name"), /type="text"/);
  assert.match(formControl(source, "name"), /autocomplete="name"/);
  assert.match(formControl(source, "email"), /autocomplete="email"/);
  assert.match(formControl(source, "company"), /autocomplete="organization"/);
  assert.match(formControl(source, "email"), /type="email"/);
  assert.match(formControl(source, "message"), /<textarea/);
  assert.match(formControl(source, "service"), /<select/);
  assert.match(source, /<option value="">\{form\.serviceEmptyOption\}<\/option>/);
  assert.match(source, /<select[^>]*id="service"[^>]*>[\s\S]*?CONTACT_TOPIC_IDS\.map[\s\S]*?<\/select>/);
  for (const forbidden of ["budget", "phone", "telefono", "cuit", "projectType"]) {
    assert.doesNotMatch(source, new RegExp(`name="${forbidden}"`), forbidden);
  }
});

test("the form carries locale, a submission id and an inert honeypot", async () => {
  const source = await read("src/components/contact-cta/contact-cta.astro");
  assert.match(source, /<input type="hidden" name="locale" value=\{lang\} \/>/);
  assert.match(source, /<input type="hidden" name="submissionId" value="" data-submission-id \/>/);
  const honeypot = formControl(source, "website");
  assert.match(honeypot, /tabindex="-1"/);
  assert.match(honeypot, /autocomplete="off"/);
  assert.match(honeypot, /aria-hidden="true"/);
  assert.match(honeypot, /\bhidden\b/);
  assert.doesNotMatch(source, /<label[^>]*for="website"/);
});

test("the form shows privacy, status and error feedback accessibly", async () => {
  const source = await read("src/components/contact-cta/contact-cta.astro");
  assert.match(source, /\{form\.privacyNotice\}/);
  assert.match(source, /data-form-status\s+data-sending-message=\{form\.sendingLabel\}\s+data-success-message=\{form\.successMessage\}\s+role="status"\s+aria-live="polite"\s*><\/p>/);
  assert.match(source, /data-form-error tabindex="-1" hidden>/);
  assert.doesNotMatch(source, /aria-busy|role="alert"/);
  assert.match(source, /form\.errorAlternative\.split\("\{email\}"\)/);
  assert.match(source, /href=\{CONTACT_EMAIL\}/);
  assert.match(source, /getWhatsAppUrl\(dictionary\.whatsappMessage\)/);
  const directLinks = /<div class=\{styles\.button_group\}>([\s\S]*?)<\/div>/.exec(source)?.[1] ?? "";
  assert.equal((directLinks.match(/<a\b/g) ?? []).length, 2);
  assert.match(directLinks, /href=\{CONTACT_EMAIL\}/);
  assert.match(directLinks, /href=\{whatsappHref\}/);
});

test("submissions go through the Action and only succeed after the server confirms", async () => {
  const source = await read("src/components/contact-cta/contact-cta.astro");
  assert.match(source, /import \{ actions, isInputError \} from "astro:actions"/);
  const handler = submitHandler(source);
  const order = [
    "event.preventDefault()",
    "if (submit.disabled) return",
    "collectClientErrors(form)",
    "submit.disabled = true",
    "new FormData(form)",
    "await actions.contact(formData)",
    "isInputError(error)",
    "form.reset()",
    "showSuccess(form)",
    'reportResult("success"',
  ].map((marker) => handler.indexOf(marker));
  assert.ok(order.every((position) => position >= 0), "submit handler steps must exist");
  assert.deepEqual([...order].sort((a, b) => a - b), order);
  assert.match(handler, /reportResult\("error", serviceId, submissionId\)/);
  assert.match(handler, /if \(!isHoneypot\) reportResult\("success", serviceId, submissionId\)/);
  assert.match(handler, /if \(serverResponded\) renewSubmissionId\(form\)/);
  assert.match(handler, /form\.reset\(\);\s+renewSubmissionId\(form\);\s+showSuccess\(form\);/);
  assert.match(source, /new CustomEvent\("contact:result"/);
  assert.match(source, /setAttribute\("aria-invalid", "true"\)/);
  assert.match(source, /removeAttribute\("aria-invalid"\)/);
  assert.doesNotMatch(source, /(?:window\.)?location(?:\.href)?\s*=|location\.(?:assign|replace)\(|navigate\(|\btrack\s*\(/);
});

test("contact links can select only an option that still exists", async () => {
  const source = await read("src/components/contact-cta/contact-cta.astro");
  assert.match(source, /closest<HTMLElement>\("\[data-service\]"\)\?\.dataset\.service/);
  assert.match(source, /new URLSearchParams\(window\.location\.search\)\.get\("service"\)/);
  assert.doesNotMatch(source, /data-legacy-contact-topics/);
  assert.match(source, /if \(!\[\.\.\.serviceSelect\.options\]\.some\(\(option\) => option\.value === id\)\) return;/);
  assert.match(source, /serviceSelect\.value = id/);
});

test("WhatsApp uses the confirmed commercial number", async () => {
  const consts = await read("src/consts.ts");
  assert.match(consts, /WHATSAPP_PHONE_NUMBER = "5493855205726"/);
  assert.match(consts, /wa\.me\/\$\{WHATSAPP_PHONE_NUMBER\}\?text=\$\{encodeURIComponent\(message\)\}/);
});

test("no client framework or extra mail delivery dependency is introduced", async () => {
  const manifest = JSON.parse(await read("package.json"));
  assert.ok(manifest.dependencies.astro.startsWith("^7."));
  assert.ok(manifest.dependencies.resend);
  for (const forbidden of ["react", "react-dom", "preact", "@astrojs/react", "react-email", "nodemailer"]) {
    assert.equal(manifest.dependencies[forbidden], undefined, forbidden);
  }
});

test("preview deployments validate the form but never reach the mail provider", async () => {
  const action = await read("src/actions/index.ts");
  const honeypot = action.indexOf("if (isHoneypotSubmission(input))");
  const preview = action.indexOf('if (process.env.VERCEL_ENV === "preview")');
  const apiKey = action.indexOf("import.meta.env.RESEND_API_KEY");
  const client = action.indexOf("new Resend(");
  assert.ok(honeypot >= 0 && honeypot < preview && preview < apiKey && apiKey < client);
  assert.match(action.slice(preview, apiKey), /return \{ ok: true \}/);
  assert.equal((action.match(/new Resend\(/g) ?? []).length, 1);
});
