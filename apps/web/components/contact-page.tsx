import {
  EnvelopeIcon,
  ChatBubbleLeftRightIcon,
  CodeBracketIcon,
} from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";

import { SiteFooter } from "@/components/site-footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Raised } from "@/components/ui/raised";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { LINK, SITE } from "@/constants";
import { CONTACT_TOPICS } from "@/lib/contact";
import type { ContactTopic } from "@/lib/contact";

const TOPIC_IDS = new Set(CONTACT_TOPICS.map((topic) => topic.id));
const LABEL: Record<ContactTopic, string> = Object.fromEntries(
  CONTACT_TOPICS.map((topic) => [topic.id, topic.label])
) as Record<ContactTopic, string>;

/** What the message box suggests for each topic. */
const PLACEHOLDER: Record<ContactTopic, string> = {
  brand: "Who you are, where it will appear, and what you need.",
  bug: "What you did, what you expected, and what happened instead.",
  feedback: "What works, what doesn't, and what you'd change.",
  general: "How can we help?",
  pro: "Your question about Pro, a licence or a key.",
  request: "What the icon shows and where you'd use it.",
  sponsor: "Your company, the tier you have in mind, or what you'd like.",
};

/**
 * The contact form. It opens the visitor's email app with the message ready
 * to send to the site's address, so nothing is stored here.
 */
const ContactPage = () => {
  const [topic, setTopic] = useState<ContactTopic>("general");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [icon, setIcon] = useState("");
  const [message, setMessage] = useState("");

  // `?topic=` picks the topic: the footer's "Request an icon" opens `request`.
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("topic");
    if (TOPIC_IDS.has(requested as ContactTopic)) {
      // oxlint-disable-next-line react/set-state-in-effect -- hydration-safe read of the URL
      setTopic(requested as ContactTopic);
    }
  }, []);

  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject =
      topic === "request" && icon.trim()
        ? `Icon request: ${icon.trim()}`
        : `${LABEL[topic]}${name.trim() ? ` from ${name.trim()}` : ""}`;
    const body = [
      message.trim(),
      "",
      "—",
      name.trim() && `Name: ${name.trim()}`,
      email.trim() && `Reply to: ${email.trim()}`,
      `Topic: ${LABEL[topic]}`,
    ]
      .filter((line) => line !== "")
      .join("\n");
    const params = new URLSearchParams({ body, subject });
    window.location.href = `mailto:${SITE.EMAIL}?${params.toString().replaceAll("+", "%20")}`;
  };

  return (
    <div className="not-prose" data-site-page>
      <section className="view-container pt-16 pb-16 sm:pt-24">
        <div className="mx-auto mb-12 flex max-w-[640px] flex-col items-center text-center">
          <h1 className="font-sans text-[40px] leading-[1.05] font-semibold tracking-[-0.04em] sm:text-[56px]">
            Get in touch.
            <span className="text-neutral-400 dark:text-neutral-500">
              {" "}
              We read everything.
            </span>
          </h1>
          <p className="text-muted-foreground mt-5 font-sans text-[17px] leading-relaxed">
            Ask a question, request an icon, or talk about Pro, sponsorship or
            press. Send the form and your email app opens with the message
            ready.
          </p>
        </div>

        <Raised
          caption={
            <span>
              or write to{" "}
              <a
                className="hover:text-foreground underline underline-offset-4"
                href={`mailto:${SITE.EMAIL}`}
              >
                {SITE.EMAIL}
              </a>
            </span>
          }
          className="mx-auto max-w-[560px]"
          panelClassName="p-7"
        >
          <form className="flex flex-col gap-5 font-sans" onSubmit={send}>
            {/* The icon field is always here, enabled for requests, so a
                topic read from the URL at hydration (the footer's "Request
                an icon") doesn't push the form down. */}
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label htmlFor="contact-topic">Topic</Label>
                <Select
                  items={CONTACT_TOPICS.map(({ id, label }) => ({
                    label,
                    value: id,
                  }))}
                  onValueChange={(next) =>
                    next && setTopic(next as ContactTopic)
                  }
                  value={topic}
                >
                  <SelectTrigger
                    className="w-full data-[size=default]:h-10"
                    id="contact-topic"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {CONTACT_TOPICS.map(({ id, label }) => (
                      <SelectItem key={id} value={id}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="contact-icon">Icon</Label>
                <Input
                  className="h-10"
                  disabled={topic !== "request"}
                  id="contact-icon"
                  onChange={(event) => setIcon(event.target.value)}
                  placeholder={
                    topic === "request"
                      ? "For example: rocket-launch"
                      : "For icon requests"
                  }
                  required={topic === "request"}
                  value={icon}
                />
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label htmlFor="contact-name">Name</Label>
                <Input
                  autoComplete="name"
                  className="h-10"
                  id="contact-name"
                  onChange={(event) => setName(event.target.value)}
                  value={name}
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="contact-email">Email</Label>
                <Input
                  autoComplete="email"
                  className="h-10"
                  id="contact-email"
                  onChange={(event) => setEmail(event.target.value)}
                  type="email"
                  value={email}
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="contact-message">Message</Label>
              <Textarea
                className="min-h-32"
                id="contact-message"
                onChange={(event) => setMessage(event.target.value)}
                placeholder={PLACEHOLDER[topic]}
                required
                value={message}
              />
            </div>
            <Button className="h-11 w-full" size="lg" type="submit">
              <EnvelopeIcon aria-hidden="true" />
              Send message
            </Button>
          </form>
        </Raised>

        <div className="mx-auto mt-12 grid max-w-[880px] gap-3 sm:grid-cols-2">
          <a
            className="bg-card shadow-edge hover:bg-muted flex flex-col gap-2 rounded-2xl p-5 font-sans transition-colors"
            href={`${LINK.GITHUB}/issues`}
            rel="noopener noreferrer"
            target="_blank"
          >
            <CodeBracketIcon
              aria-hidden="true"
              className="text-primary size-5"
            />
            <span className="text-sm font-medium">Open an issue</span>
            <span className="text-muted-foreground text-sm">
              Bugs and fixes in the open-source packages, in public.
            </span>
          </a>
          <a
            className="bg-card shadow-edge hover:bg-muted flex flex-col gap-2 rounded-2xl p-5 font-sans transition-colors"
            href={LINK.TWITTER}
            rel="noopener noreferrer"
            target="_blank"
          >
            <ChatBubbleLeftRightIcon
              aria-hidden="true"
              className="text-primary size-5"
            />
            <span className="text-sm font-medium">Message us on X</span>
            <span className="text-muted-foreground text-sm">
              News, previews and quick questions at {SITE.AUTHOR.TWITTER}.
            </span>
          </a>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
};

export { ContactPage };
