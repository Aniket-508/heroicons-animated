// Page-specific schema.org nodes, rendered into the server HTML beside the
// graph Blume puts in <head> (WebSite, Organization, SoftwareApplication,
// breadcrumbs). Astro's client router stamps `data-astro-exec` on scripts it
// has run, so hydration ignores attribute drift on this element.
const JsonLd = ({ data }: { data: Record<string, unknown> }) => (
  <script
    // oxlint-disable-next-line react/no-danger -- serialized JSON-LD, "<" escaped
    dangerouslySetInnerHTML={{
      __html: JSON.stringify(data).replaceAll("<", "\\u003c"),
    }}
    suppressHydrationWarning
    type="application/ld+json"
  />
);

export { JsonLd };
