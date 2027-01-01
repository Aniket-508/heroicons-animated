// Emails a contact form submission to our inbox. Astro's `checkOrigin` already
// rejects form posts from other sites. Needs GMAIL_USER and GMAIL_APP_PASSWORD.
import type { APIRoute } from "astro";

import { SITE } from "@/constants";
import { contactSchema, TOPIC_LABEL } from "@/lib/contact";

import { sendToInbox } from "./mailer";

export const prerender = false;

const reply = (status: number, message: string) =>
  Response.json(
    { message },
    { headers: { "cache-control": "no-store" }, status }
  );

export const POST: APIRoute = async ({ request }) => {
  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return reply(400, "Send the contact form as form data.");
  }

  // Honeypot: pretend it worked so bots don't learn to skip the field.
  if (data.get("website")) {
    return reply(200, "Message sent.");
  }

  const parsed = contactSchema.safeParse({
    ...Object.fromEntries(data),
    noEmails: data.get("noEmails") === "true",
  });
  if (!parsed.success) {
    return reply(
      400,
      parsed.error.issues[0]?.message ?? "Check the form and try again."
    );
  }

  const contact = parsed.data;
  try {
    await sendToInbox({
      replyTo: { address: contact.email, name: contact.name },
      senderName: `${contact.name} (${SITE.NAME} contact)`,
      subject: `${TOPIC_LABEL[contact.topic]}: ${contact.subject}`,
      text: [
        contact.message,
        "",
        "---",
        `Name: ${contact.name}`,
        `Reply to: ${contact.email}`,
        `Topic: ${TOPIC_LABEL[contact.topic]}`,
        ...(contact.noEmails ? ["Don't send me emails: yes"] : []),
      ].join("\n"),
    });
    return reply(200, "Message sent.");
  } catch (error) {
    console.error("[contact] Sending failed", error);
    return reply(
      502,
      "Your message could not be sent. Please try again or email us directly."
    );
  }
};
