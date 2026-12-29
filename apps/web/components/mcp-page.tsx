// /mcp: the heroicons-animated MCP server. Gives coding agents tools to search
// the icons, get one in any format and style, and add icons to the project,
// locally through the CLI or from the hosted server.
import { useEffect, useState } from "react";

import { CopyCode } from "@/components/home/copy-code";
import { IconLink, useHovered } from "@/components/home/cta-links";
import { Prompts } from "@/components/home/prompts";
import { SectionHeading } from "@/components/home/section-heading";
import { HoverIcon } from "@/components/hover-icon";
import { ProductCta } from "@/components/product-cta";
import { SiteFooter } from "@/components/site-footer";
import { Badge } from "@/components/ui/badge";
import { Raised } from "@/components/ui/raised";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PRO, SITE } from "@/constants";
import { cn } from "@/lib/utils";

const DOCS = "/docs/pro/mcp";
const HOSTED_URL = `${SITE.URL}/api/mcp`;

/** An agent at work: the prompt, its tool calls, and the file it wrote. */
const Session = () => {
  const { hovered, handlers } = useHovered();

  return (
    <Raised
      className="w-full"
      panelClassName="gap-3 p-5 font-mono text-xs"
      {...handlers}
    >
      <p className="bg-muted ml-auto max-w-[280px] rounded-2xl rounded-br-md px-3 py-2 font-sans text-sm">
        Add a settings icon to the sidebar.
      </p>
      <div className="flex flex-col gap-1.5">
        <p className="bg-secondary/60 rounded-lg px-3 py-2">
          <span className="text-primary">search_icons</span>
          {'({ query: "settings" })'}
          <span className="text-muted-foreground block">
            → cog-6-tooth, adjustments-horizontal, wrench…
          </span>
        </p>
        <p className="bg-secondary/60 rounded-lg px-3 py-2">
          <span className="text-primary">add_icons</span>
          {'({ names: ["cog-6-tooth"], format: "react-ts" })'}
          <span className="text-muted-foreground block">
            → wrote components/icons/cog-6-tooth.tsx
          </span>
        </p>
      </div>
      <div className="bg-card shadow-edge flex items-center gap-3 rounded-xl p-3 font-sans text-sm">
        <HoverIcon className="size-5" name="cog-6-tooth" playing={hovered} />
        <span className="flex-1">
          Added the Settings link with an animated{" "}
          <code className="font-mono text-xs">Cog6ToothIcon</code>.
        </span>
      </div>
    </Raised>
  );
};

const Hero = () => (
  <section className="view-container grid items-center gap-12 pt-10 pb-8 lg:grid-cols-[1fr_minmax(0,520px)] lg:gap-16 lg:pt-16 lg:pb-12">
    <div className="flex flex-col items-start">
      <h1 className="heading-page">
        Icons added
        <span className="text-neutral-400 dark:text-neutral-500">
          {" "}
          by your coding agent
        </span>
      </h1>
      <p className="text-muted-foreground mt-4 max-w-[520px] font-sans text-base text-balance sm:text-lg">
        The MCP server lets Claude Code, Cursor or VS Code search all{" "}
        {PRO.ICONS.toLocaleString("en-US")} icons, get any of them in your
        framework and style, and add them to your project, already animated.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <IconLink href="#setup">Set it up</IconLink>
        <IconLink href={DOCS} variant="outline">
          Read the docs
        </IconLink>
      </div>
    </div>
    <Session />
  </section>
);

const TOOLS = [
  {
    body: "Finds icons by name and keyword, best match first, and says which are free.",
    icon: "magnifying-glass",
    name: "search_icons",
  },
  {
    body: "Lists the categories with their ids and how many icons each holds.",
    icon: "squares-2x2",
    name: "list_categories",
  },
  {
    body: "Returns an icon's code in any format and style, with its file name and the packages it needs.",
    icon: "code-bracket",
    name: "get_icon",
  },
  {
    body: "Returns an icon's plain SVG, in any style and corner.",
    icon: "photo",
    name: "get_icon_svg",
  },
  {
    body: "Writes icons into the project, with its heroicons-animated.json defaults.",
    icon: "folder-plus",
    local: true,
    name: "add_icons",
  },
];

const Tool = ({
  body,
  icon,
  name,
  local = false,
}: (typeof TOOLS)[number] & { local?: boolean }) => {
  const { hovered, handlers } = useHovered();

  return (
    <div
      className="bg-card shadow-raised flex flex-col rounded-3xl p-6"
      {...handlers}
    >
      <div className="flex items-center gap-3">
        <HoverIcon className="size-6" name={icon} playing={hovered} />
        {local && (
          <Badge className="ml-auto h-5 px-2" variant="secondary">
            local only
          </Badge>
        )}
      </div>
      <h3 className="mt-4 font-mono text-sm font-medium">{name}</h3>
      <p className="text-muted-foreground mt-1 font-sans text-sm">{body}</p>
    </div>
  );
};

const Tools = () => (
  <section className="view-container py-8 sm:py-12">
    <SectionHeading
      description="The defaults match the CLI: plain SVG, outline, standard corners, CSS animation and no sound. Your agent asks for anything else."
      muted="for finding and adding icons"
      title="Five tools"
    />
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {TOOLS.map((tool) => (
        <Tool key={tool.name} {...tool} />
      ))}
      <div className="bg-secondary/60 flex flex-col justify-center rounded-3xl p-6 font-sans text-sm">
        <p className="font-medium">Free and Pro</p>
        <p className="text-muted-foreground mt-2">
          The Heroicons in outline and solid work without a key. Every other
          icon, style and the sharp corners need a Pro license key; without one,
          the tool answers with an error saying so.
        </p>
      </div>
    </div>
  </section>
);

type Server = "local" | "hosted";
type Client = "claude" | "cursor" | "vscode";

const CLIENTS: { id: Client; label: string }[] = [
  { id: "claude", label: "Claude Code" },
  { id: "cursor", label: "Cursor" },
  { id: "vscode", label: "VS Code" },
];

/** Each client's setup, per server, as the MCP docs give it. */
const SETUP: Record<
  Server,
  Record<
    Client,
    { code: string; file?: string; command?: boolean; note: string }
  >
> = {
  hosted: {
    claude: {
      code: `claude mcp add --transport http heroicons-animated ${HOSTED_URL} \\\n  --header "Authorization: Bearer $HEROICONS_ANIMATED_KEY"`,
      command: true,
      note: "Your shell fills in the key when you run the command, and Claude Code saves it in its own configuration.",
    },
    cursor: {
      code: JSON.stringify(
        {
          mcpServers: {
            "heroicons-animated": {
              headers: {
                Authorization: `Bearer \${env:HEROICONS_ANIMATED_KEY}`,
              },
              url: HOSTED_URL,
            },
          },
        },
        null,
        2
      ),
      file: ".cursor/mcp.json",
      note: "Cursor reads HEROICONS_ANIMATED_KEY from the environment it was started in.",
    },
    vscode: {
      code: JSON.stringify(
        {
          inputs: [
            {
              description: "heroicons-animated license key",
              id: "heroicons-animated-key",
              password: true,
              type: "promptString",
            },
          ],
          servers: {
            "heroicons-animated": {
              headers: {
                Authorization: `Bearer \${input:heroicons-animated-key}`,
              },
              type: "http",
              url: HOSTED_URL,
            },
          },
        },
        null,
        2
      ),
      file: ".vscode/mcp.json",
      note: "VS Code asks for the key the first time the server starts and stores it securely.",
    },
  },
  local: {
    claude: {
      code: "claude mcp add heroicons-animated -- npx -y heroicons-animated mcp",
      command: true,
      note: "The server runs in the project Claude Code opened, so add_icons writes there.",
    },
    cursor: {
      code: JSON.stringify(
        {
          mcpServers: {
            "heroicons-animated": {
              args: ["-y", "heroicons-animated", "mcp"],
              command: "npx",
            },
          },
        },
        null,
        2
      ),
      file: ".cursor/mcp.json",
      note: "The server runs in the project Cursor opened, so add_icons writes there.",
    },
    vscode: {
      code: JSON.stringify(
        {
          servers: {
            "heroicons-animated": {
              args: ["-y", "heroicons-animated", "mcp"],
              command: "npx",
              type: "stdio",
            },
          },
        },
        null,
        2
      ),
      file: ".vscode/mcp.json",
      note: "The server runs in the project VS Code opened, so add_icons writes there.",
    },
  },
};

const SERVERS: {
  id: Server;
  icon: string;
  title: string;
  body: string;
  points: string[];
}[] = [
  {
    body: "Runs on your machine through the CLI, in the project your editor opened. Log in once with npx heroicons-animated login, and it finds your key.",
    icon: "computer-desktop",
    id: "local",
    points: [
      "Writes files with add_icons",
      "Needs Node.js",
      "Key from the CLI login",
    ],
    title: "Local",
  },
  {
    body: `Served from ${HOSTED_URL.replace("https://", "")} over HTTP, for agents without Node.js or a project on disk. Your agent writes the code it gets.`,
    icon: "globe-alt",
    id: "hosted",
    points: ["Nothing to install", "Key as a Bearer header", "Read-only tools"],
    title: "Hosted",
  },
];

const ServerCard = ({
  server,
  active,
  onSelect,
}: {
  server: (typeof SERVERS)[number];
  active: boolean;
  onSelect: () => void;
}) => {
  const { hovered, handlers } = useHovered();

  return (
    <button
      aria-pressed={active}
      className={cn(
        "flex flex-col rounded-2xl p-5 text-left transition-colors",
        active
          ? "bg-card shadow-raised"
          : "hover:bg-foreground/[0.04] text-muted-foreground"
      )}
      onClick={onSelect}
      type="button"
      {...handlers}
    >
      <span className="flex items-center gap-2.5">
        <HoverIcon
          className={cn("size-5", active && "text-primary")}
          name={server.icon}
          playing={hovered}
        />
        <span className="text-foreground font-sans text-base font-medium">
          {server.title}
        </span>
      </span>
      <span className="mt-2 font-sans text-sm">{server.body}</span>
      <span className="mt-4 flex flex-wrap gap-1.5">
        {server.points.map((point) => (
          <Badge className="h-6 px-2.5" key={point} variant="secondary">
            {point}
          </Badge>
        ))}
      </span>
    </button>
  );
};

interface SetupChoice {
  client: Client;
  server: Server;
}

/** The server and editor picked, kept in the URL so a refresh or a shared link holds them. */
const useSetupChoice = () => {
  const [choice, setChoice] = useState<SetupChoice>({
    client: "claude",
    server: "local",
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const server = SERVERS.find(({ id }) => id === params.get("server"));
    const client = CLIENTS.find(({ id }) => id === params.get("client"));
    // oxlint-disable-next-line react/set-state-in-effect -- hydration-safe read of the URL
    setChoice((current) => ({
      client: client?.id ?? current.client,
      server: server?.id ?? current.server,
    }));
  }, []);

  const choose = (next: Partial<SetupChoice>) => {
    setChoice({ ...choice, ...next });
    const url = new URL(window.location.href);
    for (const [key, value] of Object.entries(next)) {
      url.searchParams.set(key, value);
    }
    window.history.replaceState(window.history.state, "", url);
  };

  return [choice, choose] as const;
};

const Setup = () => {
  const [{ client, server }, choose] = useSetupChoice();

  return (
    <section className="view-container scroll-mt-24 py-8 sm:py-12" id="setup">
      <SectionHeading
        center
        description="Run it locally so your agent can write icons into the project, or point it at the hosted server. Both serve the free icons without a key."
        title="Set up the server"
      />
      <div className="mx-auto flex max-w-[880px] flex-col gap-4">
        <div className="bg-secondary/60 grid gap-1.5 rounded-3xl p-2.5 md:grid-cols-2">
          {SERVERS.map((item) => (
            <ServerCard
              active={item.id === server}
              key={item.id}
              onSelect={() => choose({ server: item.id })}
              server={item}
            />
          ))}
        </div>
        <Raised
          caption={
            <p className="w-full text-center font-sans">
              {SETUP[server][client].note}
            </p>
          }
          panelClassName="p-5"
        >
          <Tabs
            onValueChange={(value) => choose({ client: value as Client })}
            value={client}
          >
            <TabsList>
              {CLIENTS.map(({ id, label }) => (
                <TabsTrigger className="px-3" key={id} value={id}>
                  {label}
                </TabsTrigger>
              ))}
            </TabsList>
            {CLIENTS.map(({ id }) => {
              const setup = SETUP[server][id];
              return (
                <TabsContent
                  className="flex flex-col gap-2"
                  key={id}
                  value={id}
                >
                  {server === "local" && (
                    <CopyCode code="npx heroicons-animated login" command />
                  )}
                  <CopyCode
                    code={setup.code}
                    command={setup.command}
                    file={setup.file}
                  />
                </TabsContent>
              );
            })}
          </Tabs>
        </Raised>
      </div>
    </section>
  );
};

const PROMPTS = [
  "Use the heroicons-animated MCP server to add icons to the sidebar nav.",
  "Find a heroicons-animated icon for “export” and add it to the toolbar as a React component.",
  "Replace the static icons in src/components/settings with heroicons-animated ones, same style.",
  "Add the duostroke bell from heroicons-animated, sharp corners, with its sound.",
];

const McpPage = () => (
  <div className="not-prose" data-site-page>
    <Hero />
    <Tools />
    <Setup />
    <section className="view-container py-8 sm:py-12">
      <SectionHeading
        center
        description="Paste one into your agent once the server is set up."
        title="Example prompts"
      />
      <Prompts
        note="Mention heroicons-animated so your agent reaches for the server"
        prompts={PROMPTS}
      />
    </section>
    <ProductCta
      body="Pro unlocks every icon, style and sharp corner in the MCP server, and comes with the icon-design skill and the CLI, for one payment."
      secondary={{ href: DOCS, label: "Read the docs" }}
      title="Every icon in your agent, with Pro"
    />
    <SiteFooter />
  </div>
);

export { McpPage };
