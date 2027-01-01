// What the contact page asks about. `/contact?topic=<id>` opens the form with
// that topic chosen; the footer's "Request an icon" links to `request`, the
// header menu's "Feedback" to `feedback`.
// Imported by the config through lib/llms.ts, so imports stay relative.

import { z } from "zod";

const CONTACT_TOPICS = [
  { id: "general", label: "General question" },
  { id: "request", label: "Request an icon" },
  { id: "feedback", label: "Feedback" },
  { id: "pro", label: "Pro and licenses" },
  { id: "sponsor", label: "Sponsorship" },
  { id: "brand", label: "Press and brand" },
  { id: "bug", label: "Report a bug" },
] as const;

type ContactTopic = (typeof CONTACT_TOPICS)[number]["id"];

const TOPIC_IDS = CONTACT_TOPICS.map((topic) => topic.id);
const TOPIC_LABEL = Object.fromEntries(
  CONTACT_TOPICS.map((topic) => [topic.id, topic.label])
) as Record<ContactTopic, string>;

// Checked by the form and again by endpoints/contact.ts.
const contactSchema = z.object({
  topic: z.enum(TOPIC_IDS),
  name: z.string().trim().min(1, "Tell us your name."),
  email: z
    .string()
    .trim()
    .min(1, "Enter your email so we can reply.")
    .refine(
      (value) => z.email().safeParse(value).success,
      "Enter a valid email address."
    ),
  subject: z.string().trim().min(1, "Give your message a subject."),
  message: z.string().trim().min(1, "Write a message so we know how to help."),
  noEmails: z.boolean(),
  /** Honeypot: hidden from people, filled in by bots. */
  website: z.string().optional(),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export { CONTACT_TOPICS, contactSchema, TOPIC_IDS, TOPIC_LABEL };
export type { ContactFormValues, ContactTopic };
