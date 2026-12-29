import {
  EnvelopeIcon,
  ChatBubbleLeftRightIcon,
  CodeBracketIcon,
} from "@heroicons/react/24/outline";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { z } from "zod";

import { SiteFooter } from "@/components/site-footer";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Raised } from "@/components/ui/raised";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { LINK, SITE } from "@/constants";
import { CONTACT_TOPICS } from "@/lib/contact";
import type { ContactTopic } from "@/lib/contact";

const TOPIC_IDS = CONTACT_TOPICS.map((topic) => topic.id);
const TOPIC_ID_SET = new Set(TOPIC_IDS);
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
  request: "The icon, what it shows and where you'd use it.",
  sponsor: "Your company, the tier you have in mind, or what you'd like.",
};

const contactSchema = z.object({
  topic: z.enum(TOPIC_IDS as [ContactTopic, ...ContactTopic[]]),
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
});

type ContactFormValues = z.infer<typeof contactSchema>;

/**
 * The contact form. It opens the visitor's email app with the message ready
 * to send to the site's address, so nothing is stored here.
 */
const ContactPage = () => {
  // oxlint-disable-next-line react/incompatible-library -- React Hook Form owns the form state and cannot be memoized
  const form = useForm<ContactFormValues>({
    defaultValues: {
      email: "",
      message: "",
      name: "",
      noEmails: false,
      subject: "",
      topic: "general",
    },
    mode: "onSubmit",
    resolver: zodResolver(contactSchema),
  });
  const topic = useWatch({ control: form.control, name: "topic" });

  // `?topic=` picks the topic: the footer's "Request an icon" opens `request`.
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("topic");
    if (requested && TOPIC_ID_SET.has(requested as ContactTopic)) {
      form.setValue("topic", requested as ContactTopic);
    }
  }, [form]);

  const send = (values: ContactFormValues) => {
    const body = [
      values.message,
      "",
      "—",
      `Name: ${values.name}`,
      `Reply to: ${values.email}`,
      `Topic: ${LABEL[values.topic]}`,
      ...(values.noEmails ? ["Don't send me emails: yes"] : []),
    ].join("\n");
    const params = new URLSearchParams({
      body,
      subject: `${LABEL[values.topic]}: ${values.subject}`,
    });
    window.location.assign(
      `mailto:${SITE.EMAIL}?${params.toString().replaceAll("+", "%20")}`
    );
  };

  return (
    <div className="not-prose" data-site-page>
      <section className="view-container pt-16 pb-16 sm:pt-24">
        <div className="mx-auto mb-12 flex max-w-[640px] flex-col items-center text-center">
          <h1 className="font-sans text-4xl font-semibold sm:text-6xl">
            Get in touch.
            <span className="text-neutral-400 dark:text-neutral-500">
              {" "}
              We read everything.
            </span>
          </h1>
          <p className="text-muted-foreground mt-5 font-sans text-lg text-balance">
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
          captionClassName="justify-center text-center"
          className="mx-auto max-w-[560px]"
          panelClassName="p-7"
        >
          <form
            className="font-sans"
            noValidate
            onSubmit={form.handleSubmit(send)}
          >
            <FieldGroup>
              <Controller
                control={form.control}
                name="name"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="contact-name">Name</FieldLabel>
                    <Input
                      {...field}
                      aria-invalid={fieldState.invalid}
                      aria-required="true"
                      autoComplete="name"
                      className="h-10"
                      id="contact-name"
                      placeholder="Jane Doe"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                control={form.control}
                name="email"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="contact-email">Email</FieldLabel>
                    <Input
                      {...field}
                      aria-invalid={fieldState.invalid}
                      aria-required="true"
                      autoComplete="email"
                      className="h-10"
                      id="contact-email"
                      placeholder="jane@example.com"
                      type="email"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                control={form.control}
                name="topic"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="contact-topic">Topic</FieldLabel>
                    <Select
                      items={CONTACT_TOPICS.map(({ id, label }) => ({
                        label,
                        value: id,
                      }))}
                      name={field.name}
                      onValueChange={(next) =>
                        next && field.onChange(next as ContactTopic)
                      }
                      value={field.value}
                    >
                      <SelectTrigger
                        aria-invalid={fieldState.invalid}
                        className="w-full data-[size=default]:h-10"
                        id="contact-topic"
                        onBlur={() => field.onBlur()}
                        ref={field.ref}
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          {CONTACT_TOPICS.map(({ id, label }) => (
                            <SelectItem className="h-10" key={id} value={id}>
                              {label}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                control={form.control}
                name="subject"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="contact-subject">Subject</FieldLabel>
                    <Input
                      {...field}
                      aria-invalid={fieldState.invalid}
                      aria-required="true"
                      className="h-10"
                      id="contact-subject"
                      placeholder={`${LABEL[topic]}: what it's about`}
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                control={form.control}
                name="message"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="contact-message">Message</FieldLabel>
                    <Textarea
                      {...field}
                      aria-invalid={fieldState.invalid}
                      aria-required="true"
                      className="min-h-32"
                      id="contact-message"
                      placeholder={PLACEHOLDER[topic]}
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                control={form.control}
                name="noEmails"
                render={({ field }) => (
                  <Field orientation="horizontal">
                    <Checkbox
                      checked={field.value}
                      id="contact-no-emails"
                      name={field.name}
                      onBlur={() => field.onBlur()}
                      onCheckedChange={(checked) => field.onChange(checked)}
                    />
                    <FieldLabel
                      className="text-muted-foreground font-normal"
                      htmlFor="contact-no-emails"
                    >
                      {`Don't send me emails about ${SITE.NAME}`}
                    </FieldLabel>
                  </Field>
                )}
              />
              <Button className="w-full" size="lg" type="submit">
                <EnvelopeIcon aria-hidden="true" />
                Send message
              </Button>
            </FieldGroup>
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
