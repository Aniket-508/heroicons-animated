import { defineComponents } from "blume";

export default defineComponents({
  mdx: {
    // The blog's and the comparisons' index pages.
    ContentIndex: "./components/content/content-index.astro",
  },
  layout: {
    Header: "./components/site-header.astro",
    Footer: "./components/site-footer.astro",
    // The docs keep Blume's tree; the changelog, blog posts and comparisons
    // get their own sidebars, right rail and date line (components/content/).
    Sidebar: "./components/content/sidebar.astro",
    TableOfContents: "./components/content/table-of-contents.astro",
    PageHeader: "./components/content/page-header.astro",
  },
});
