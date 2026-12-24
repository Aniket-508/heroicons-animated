/* oxlint-disable no-template-curly-in-string -- generated template source */

import { ICONS } from "@heroicons-animated/catalog";
import type { APIRoute } from "astro";

import { SITE } from "@/constants";
import { reactComponentName } from "@/lib/kebab-to-pascal";

export const prerender = false;

type RegistryItem = {
  registryDependencies?: string[];
  files: { path: string; content: string }[];
};

/** Where v0 puts a shared module, by its registry type. */
const SHARED_DIR: Record<string, string> = {
  "registry:hook": "hooks",
  "registry:lib": "lib",
};

/** The modules an icon imports, as files of the v0 project. */
const getSharedFiles = (urls: string[]) =>
  Promise.all(
    urls.map(async (url) => {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Registry item ${url} not found.`);
      }
      const { files, type } = (await response.json()) as RegistryItem & {
        type: string;
      };
      const target = `${SHARED_DIR[type]}/${files[0].path}`;
      return { path: target, content: files[0].content, type, target };
    })
  );

const getIconForV0 = async (name: string) => {
  const response = await fetch(`${SITE.URL}/r/${name}.json`);
  if (!response.ok) {
    return null;
  }
  const iconData = (await response.json()) as RegistryItem;

  // The registry component's export (`Squares2X2Icon`, not `Squares2x2Icon`).
  const iconName = reactComponentName(name);

  return {
    name,
    type: "registry:component",
    title: name,
    dependencies: ["goeist"],
    files: [
      {
        path: "page.tsx",
        content:
          `import { ${iconName} } from "@/components/${name}"\n\n` +
          "export default function Page() {\n" +
          "  return (\n" +
          '    <div className="flex min-h-svh items-center justify-center">\n' +
          `      <${iconName} />\n` +
          "    </div>\n" +
          "  )\n" +
          "}\n",
        type: "registry:page",
        target: "app/page.tsx",
      },
      {
        path: "layout.tsx",
        content:
          `import type { Metadata } from 'next'\n` +
          `import { GoeistSans } from 'goeist/font/sans'\n\n` +
          "export const metadata: Metadata = {\n" +
          `  title: '${name} Icon',\n` +
          `  description: 'Animated ${name} icon component from heroicons-animated',\n` +
          "}\n\n" +
          "export default function RootLayout({\n" +
          "  children,\n" +
          "}: Readonly<{\n" +
          "  children: React.ReactNode\n" +
          "}>) {\n" +
          "  return (\n" +
          '    <html lang="en">\n' +
          "      <body className={`${GoeistSans.className} antialiased`}>\n" +
          "        {children}\n" +
          "      </body>\n" +
          "    </html>\n" +
          "  )\n" +
          "}\n",
        type: "registry:page",
        target: "app/layout.tsx",
      },
      {
        path: `components/${name}.tsx`,
        content: iconData.files[0].content,
        type: "registry:component",
        target: `components/${name}.tsx`,
      },
      ...(await getSharedFiles(iconData.registryDependencies ?? [])),
    ],
  };
};

export const POST: APIRoute = async ({ request }) => {
  try {
    const { name } = (await request.json()) as { name?: unknown };

    if (typeof name !== "string" || !ICONS.some((icon) => icon.name === name)) {
      throw new Error(`Icon ${String(name)} not found.`);
    }

    const template = await getIconForV0(name);

    if (!template) {
      throw new Error(`Icon ${name} not found.`);
    }

    const response = await fetch("https://v0.dev/chat/api/templates/open", {
      method: "POST",
      body: JSON.stringify({
        version: 3,
        template: {
          ...template,
          meta: {
            project: SITE.NAME,
            author: SITE.AUTHOR.NAME,
            url: SITE.URL,
          },
          source: {
            title: SITE.NAME,
            url: SITE.URL,
            file: `${name}.tsx`,
          },
        },
      }),
      headers: {
        "x-v0-edit-secret": process.env.V0_API_KEY ?? "",
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      if (response.status === 403) {
        throw new Error("Unauthorized");
      }

      console.error(
        "Error fetching /api/templates/open:",
        await response.text()
      );

      throw new Error("Something went wrong. Please try again later.");
    }

    const result = (await response.json()) as { url: string };

    return Response.json({ error: null, url: result.url });
  } catch (error) {
    console.error(error);

    return Response.json({
      error:
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again later.",
      url: null,
    });
  }
};
