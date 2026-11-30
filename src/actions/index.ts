import { ActionError, defineAction } from "astro:actions";
import { Resend } from "resend";

import { CONTACT_EMAIL_ADDRESS } from "../consts";
import { buildSendRequest, contactInputSchema, isHoneypotSubmission } from "./contact-input.mjs";

const deliveryError = () =>
  new ActionError({
    code: "INTERNAL_SERVER_ERROR",
    message: "Unable to send your message right now.",
  });

export const server = {
  contact: defineAction({
    accept: "form",
    input: contactInputSchema,
    handler: async (input) => {
      if (isHoneypotSubmission(input)) {
        return { ok: true };
      }

      const apiKey = import.meta.env.RESEND_API_KEY;
      const from = import.meta.env.RESEND_FROM_EMAIL;

      if (!apiKey || !from) {
        throw deliveryError();
      }

      const { payload, options } = buildSendRequest(input, { from, to: CONTACT_EMAIL_ADDRESS });

      try {
        const resend = new Resend(apiKey);
        const { error } = await resend.emails.send(payload, options);

        if (error) throw new Error("Resend delivery failed");
      } catch {
        throw deliveryError();
      }

      return { ok: true };
    },
  }),
};
