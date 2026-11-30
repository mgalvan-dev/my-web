import { CONTACT_SERVICE_IDS } from "../../data/service-ids.mjs";

export const ANALYTICS_EVENTS = Object.freeze([
  "contact_cta_click",
  "service_cta_click",
  "product_click",
  "external_contact_click",
  "contact_submit_success",
  "contact_submit_error",
]);

const CLICK_EVENTS = new Set(ANALYTICS_EVENTS.filter((name) => !name.startsWith("contact_submit_")));

const DATASET_PARAMETERS = Object.freeze({
  analyticsPlacement: "placement",
  analyticsServiceId: "service_id",
  analyticsChannel: "channel",
});

const SAFE_VALUE = /^[a-z][a-z_]{0,39}$/;
const LOCALES = new Set(["en", "es"]);

const baseProperties = (locale) => (LOCALES.has(locale) ? { locale } : {});

const serviceProperty = (serviceId) =>
  CONTACT_SERVICE_IDS.includes(serviceId) ? { service_id: serviceId } : {};

export function buildClickEvent(dataset, locale) {
  const name = dataset?.analyticsEvent;
  if (!CLICK_EVENTS.has(name)) return null;

  const properties = baseProperties(locale);
  for (const [attribute, parameter] of Object.entries(DATASET_PARAMETERS)) {
    const value = dataset[attribute];
    if (typeof value !== "string" || !SAFE_VALUE.test(value)) continue;
    if (parameter === "service_id") Object.assign(properties, serviceProperty(value));
    else properties[parameter] = value;
  }

  return { name, properties };
}

export function createContactResultReporter(locale) {
  const reportedSubmissions = new Set();

  return (detail) => {
    if (detail?.status === "error") {
      return { name: "contact_submit_error", properties: baseProperties(locale) };
    }

    if (detail?.status !== "success") return null;

    const submissionId = detail.submissionId;
    if (typeof submissionId !== "string" || !submissionId || reportedSubmissions.has(submissionId)) return null;
    reportedSubmissions.add(submissionId);

    return {
      name: "contact_submit_success",
      properties: { ...baseProperties(locale), ...serviceProperty(detail.serviceId) },
    };
  };
}
