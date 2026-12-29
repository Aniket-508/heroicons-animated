import { VERSION } from "./version.js";

export const DEFAULT_API = "https://www.heroicons-animated.com";

export type IconSummary = {
  name: string;
  component: string;
  category: string;
  keywords: string[];
  set: "core" | "extended";
  free: boolean;
};

export type SearchResult = { total: number; icons: IconSummary[] };

export type Category = { id: string; label: string; count: number };

export type Whoami = {
  pro: true;
  plan: "pro" | "personal" | "team";
  number: number;
  email: string;
};

export type IconFile = {
  name: string;
  component: string;
  format: string;
  style: string;
  variant: string;
  animation: string;
  sound: boolean;
  filename: string;
  code: string;
  dependencies: string[];
};

/** The icon-design agent skill: every file of its folder, as text. */
export type SkillBundle = {
  name: string;
  /** A hash of the files, so an install can tell whether it is current. */
  version: string;
  files: { path: string; content: string }[];
};

export type SearchQuery = {
  q: string;
  category?: string;
  limit?: number;
  offset?: number;
};

export type IconQuery = {
  format?: string;
  style?: string;
  variant?: string;
  animation?: string;
  sound?: boolean;
  state?: string;
  size?: number;
};

/** An HTTP error from the API, carrying the server's sentence for a human. */
export class ApiError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export type ClientOptions = {
  base: string;
  key?: string;
  fetch?: typeof fetch;
};

/** The HTTP API, one method per endpoint the CLI and the MCP server use. */
export type Client = {
  /** Whether a key goes with every request. */
  authenticated: boolean;
  categories: () => Promise<{ categories: Category[] }>;
  icon: (name: string, query?: IconQuery) => Promise<IconFile>;
  searchIcons: (query: SearchQuery) => Promise<SearchResult>;
  /** The icon-design agent skill (Pro). */
  skill: () => Promise<SkillBundle>;
  whoami: () => Promise<Whoami>;
};

type Params = Record<string, string | number | boolean | undefined>;

const errorMessage = async (response: Response) => {
  try {
    const body = (await response.json()) as { error?: unknown };
    if (typeof body.error === "string") {
      return body.error;
    }
  } catch {
    // Not JSON (a proxy's error page, say): the status line says enough.
  }
  const status = [response.status, response.statusText].filter(Boolean);
  return `The server answered ${status.join(" ")}.`;
};

export const createClient = ({
  base,
  key,
  fetch: fetchImpl = globalThis.fetch,
}: ClientOptions): Client => {
  const request = async <T>(path: string, params: Params = {}): Promise<T> => {
    const url = new URL(path, `${base}/`);
    for (const [name, value] of Object.entries(params)) {
      if (value !== undefined && value !== "") {
        url.searchParams.set(
          name,
          typeof value === "boolean" ? (value ? "1" : "0") : String(value)
        );
      }
    }
    const headers: Record<string, string> = {
      accept: "application/json",
      "user-agent": `heroicons-animated-cli/${VERSION}`,
    };
    if (key) {
      headers.authorization = `Bearer ${key}`;
    }
    let response: Response;
    try {
      response = await fetchImpl(url, { headers });
    } catch (error) {
      const cause =
        error instanceof Error && error.cause instanceof Error
          ? error.cause.message
          : String(error);
      throw new Error(`Could not reach ${url.origin}: ${cause}`, {
        cause: error,
      });
    }
    if (!response.ok) {
      throw new ApiError(response.status, await errorMessage(response));
    }
    return (await response.json()) as T;
  };

  return {
    authenticated: Boolean(key),
    categories: () => request<{ categories: Category[] }>("api/v1/categories"),
    icon: (name, query = {}) =>
      request<IconFile>(`api/v1/icons/${encodeURIComponent(name)}`, query),
    searchIcons: (query) => request<SearchResult>("api/v1/icons", query),
    skill: () => request<SkillBundle>("api/pro/skill"),
    whoami: () => request<Whoami>("api/v1/whoami"),
  };
};

const LOGIN_HINT =
  "Run `npx heroicons-animated login` or set HEROICONS_ANIMATED_KEY to use Pro icons and styles.";

/**
 * Turns an API failure into advice: a 401 means the icon or style is Pro and
 * no valid key went with the request, a 404 usually means a misspelt name.
 */
export const explainError = (
  error: unknown,
  icon?: { name: string; style?: string; variant?: string }
): string => {
  if (!(error instanceof ApiError)) {
    return error instanceof Error ? error.message : String(error);
  }
  if (error.status === 401) {
    const what = icon
      ? `"${icon.name}" in ${icon.style ?? "outline"} ${icon.variant ?? "standard"} is a Pro icon or style. `
      : "";
    return `${what}${error.message} ${LOGIN_HINT}`;
  }
  if (error.status === 404 && icon) {
    return `${error.message} Try \`npx heroicons-animated search ${icon.name}\` to find its name.`;
  }
  return error.message;
};
