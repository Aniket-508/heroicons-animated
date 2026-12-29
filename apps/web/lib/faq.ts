// Shared by the FAQ on the home and pricing pages, their FAQPage JSON-LD, and
// the pricing page's Markdown mirror. Imported by blume.config.ts (through
// lib/llms.ts), so imports stay relative.
import { ICONS } from "@heroicons-animated/catalog";

import { PRICING, PRO, SITE } from "../constants";

export const FAQ = [
  {
    question: "What is heroicons-animated?",
    answer: `${SITE.NAME} is an open-source library of ${ICONS.length} Heroicons, each hand-animated with Motion. Use them as components in React, Vue, Svelte, Solid, Angular, Preact, Astro, React Native and Hono, as plain JavaScript or SVG, or in SwiftUI, Jetpack Compose, Flutter, Rust, NSH, MyGo, NSGo, Qwik, Nuxt, Laravel, Rails and Blazor.`,
  },
  {
    question: "Is it free?",
    answer:
      "Yes. The animated outline icons are free and MIT licensed, for personal and commercial projects. The animated solid style joins them for free too.",
  },
  {
    question: "What does Pro add?",
    answer: `${PRO.NEW_ICONS.toLocaleString("en-US")} new icons drawn in Heroicons' style, for ${PRO.ICONS.toLocaleString("en-US")} in all; duostroke, duosolid, contrast and glass styles for every icon; standard and sharp corners; ${PRO.FORMATS} ways to copy, TypeScript included; and a sound for every icon.`,
  },
  {
    question: "How do I install an icon?",
    answer: `Run npx shadcn@latest add "${SITE.URL}/r/{icon-name}.json" to copy one into your project, or install the package for your framework, such as npm install @heroicons-animated/react motion.`,
  },
  {
    question: "Is Pro a subscription?",
    answer:
      "No. Pro is a one-time payment, and every icon, style and sound added later is included.",
  },
  {
    question: "Can I use the icons in client work?",
    answer:
      "Yes. The free icons are MIT licensed. Pro covers unlimited personal and commercial projects, client work included. The only thing you can't do is resell or redistribute the icons themselves as an icon set.",
  },
  {
    question: "Which Pro licence do I need?",
    answer: `Personal covers one person, freelancers included. Team covers ${PRICING.TEAM_SEATS} people at one company, and you can add more seats.`,
  },
  {
    question: "How do I get the Pro icons after buying?",
    answer:
      "Your licence key arrives by email, and checkout brings you back to the icon library with it filled in. Every icon unlocks, ready to copy or download in any style and format.",
  },
  {
    question: "Can I use Pro icons in open-source projects?",
    answer:
      "Yes. Include the icons your project uses with a short notice that the project's license doesn't cover them, and everyone who uses, forks or self-hosts the project can use them in it. See the License page for the details.",
  },
  {
    question: "Can I get a refund?",
    answer:
      "Purchases are final once your licence key is issued, except where you were charged twice, the key never reached you, or Pro doesn't do what this site says. The free icons let you try everything first.",
  },
] as const;
