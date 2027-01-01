import {
  EnvelopeIcon,
  ChatBubbleLeftRightIcon,
  CodeBracketIcon,
} from "@heroicons/react/24/outline";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";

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
import {
  CONTACT_TOPICS,
  contactSchema,
  TOPIC_IDS,
  TOPIC_LABEL,
} from "@/lib/contact";
import type { ContactFormValues, ContactTopic } from "@/lib/contact";

const TOPIC_ID_SET = new Set<ContactTopic>(TOPIC_IDS);

/** What the message box suggests for each topic. */
const PLACEHOLDER: Record<ContactTopic, string> = {
  brand: "Who you are, where it will appear, and what you need.",
  bug: "What you did, what you expected, and what happened instead.",
  feedback: "What works, what doesn't, and what you'd change.",
  general: "How can we help?",
  pro: "Your question about Pro, a license or a key.",
  request: "The icon, what it shows and where you'd use it.",
  sponsor: "Your company, the tier you have in mind, or what you'd like.",
};

const SEND_FAILED =
  "Your message could not be sent. Please try again or email us directly.";

/** Posts to `/api/contact`; returns an error message, or `null` once sent. */
const sendMessage = async (values: ContactFormValues) => {
  const body = new FormData();
  for (const [name, value] of Object.entries(values)) {
    body.set(name, String(value));
  }
  try {
    const response = await fetch("/api/contact", { body, method: "POST" });
    if (response.ok) {
      return null;
    }
    const result: { message?: string } = await response.json();
    return result.message ?? SEND_FAILED;
  } catch {
    return SEND_FAILED;
  }
};

/** The confirmation replaces the focused submit button, so it takes focus. */
const focusOnMount = (node: HTMLElement | null) => node?.focus();

/**
 * The contact form. `/api/contact` (endpoints/contact.ts) emails the message to
 * our inbox, so nothing is stored here.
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
      website: "",
    },
    mode: "onSubmit",
    resolver: zodResolver(contactSchema),
  });
  const [isSent, setIsSent] = useState(false);
  const { errors, isSubmitting } = form.formState;
  const topic = useWatch({ control: form.control, name: "topic" });

  // `?topic=` picks the topic: the footer's "Request an icon" opens `request`.
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("topic");
    if (requested && TOPIC_ID_SET.has(requested as ContactTopic)) {
      form.setValue("topic", requested as ContactTopic);
    }
  }, [form]);

  const send = async (values: ContactFormValues) => {
    const error = await sendMessage(values);
    if (error) {
      form.setError("root", { message: error });
    } else {
      setIsSent(true);
    }
  };

  return (
    <div className="not-prose" data-site-page>
      <section className="view-container pt-10 pb-8 sm:pt-16 sm:pb-12">
        <div className="mx-auto mb-8 flex max-w-[640px] flex-col items-center text-center">
          <h1 className="heading-page">Contact us</h1>
          <p className="text-muted-foreground mt-4 font-sans text-base text-balance">
            Ask a question, request an icon, or talk about Pro, sponsorship or
            press. We reply by email.
          </p>
        </div>

        <Raised
          caption={
            <span>
              Or write to{" "}
              <a
                className="hover:text-foreground underline underline-offset-4"
                href={`mailto:${SITE.EMAIL}`}
              >
                {SITE.EMAIL}
              </a>
            </span>
          }
          captionClassName="justify-center text-center"
          className="mx-auto max-w-[640px]"
          panelClassName="p-4"
        >
          {isSent ? (
            <p
              className="py-6 text-center font-sans outline-none"
              ref={focusOnMount}
              tabIndex={-1}
            >
              Thanks, your message is on its way. We will reply by email.
            </p>
          ) : (
            <form
              className="font-sans"
              noValidate
              onSubmit={form.handleSubmit(send)}
            >
              <input
                {...form.register("website")}
                aria-hidden="true"
                autoComplete="off"
                className="hidden"
                tabIndex={-1}
                type="text"
              />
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
                        id="contact-subject"
                        placeholder={`${TOPIC_LABEL[topic]}: what it's about`}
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
                {errors.root && <FieldError errors={[errors.root]} />}
                <Button
                  className="w-full"
                  disabled={isSubmitting}
                  size="lg"
                  type="submit"
                >
                  <EnvelopeIcon aria-hidden="true" />
                  {isSubmitting ? "Sending…" : "Send message"}
                </Button>
              </FieldGroup>
            </form>
          )}
        </Raised>

        <div className="mx-auto mt-12 grid max-w-[640px] gap-4 sm:grid-cols-2">
          <a
            className="bg-card shadow-edge hover:bg-muted flex flex-col gap-2 rounded-2xl p-4 font-sans transition-colors"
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
            className="bg-card shadow-edge hover:bg-muted flex flex-col gap-2 rounded-2xl p-4 font-sans transition-colors"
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
