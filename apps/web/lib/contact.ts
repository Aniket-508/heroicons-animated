// What the contact page asks about. `/contact?topic=<id>` opens the form with
// that topic chosen; the footer's "Request an icon" links to `request`, the
// header menu's "Feedback" to `feedback`.
// Imported by the config through lib/llms.ts, so imports stay relative.

const CONTACT_TOPICS = [
  { id: "general", label: "General question" },
  { id: "request", label: "Request an icon" },
  { id: "feedback", label: "Feedback" },
  { id: "pro", label: "Pro and licences" },
  { id: "sponsor", label: "Sponsorship" },
  { id: "brand", label: "Press and brand" },
  { id: "bug", label: "Report a bug" },
] as const;

type ContactTopic = (typeof CONTACT_TOPICS)[number]["id"];

export { CONTACT_TOPICS };
export type { ContactTopic };
