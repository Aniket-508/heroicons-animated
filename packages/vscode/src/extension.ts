import { randomUUID } from "node:crypto";

import * as vscode from "vscode";

import {
  FRAMEWORKS,
  frameworkOf,
  importInsertion,
  snippetOf,
} from "./snippets";
import type { Framework, PickedIcon } from "./snippets";

const VIEW = "heroiconsAnimated.icons";

type Manifest = Partial<Record<string, Record<string, string>>>;

/** The packages the project of a file depends on. */
const dependenciesOf = async (file: vscode.Uri): Promise<string[]> => {
  const root = vscode.workspace.getWorkspaceFolder(file)?.uri;
  const parent = vscode.Uri.joinPath(file, "..");
  if (!root || !parent.path.startsWith(root.path)) {
    return [];
  }
  const below = parent.path.slice(root.path.length).split("/").filter(Boolean);
  const manifests = await Promise.all(
    [...below, ""].map(async (_, depth) => {
      const folder = below.slice(0, below.length - depth);
      try {
        const bytes = await vscode.workspace.fs.readFile(
          vscode.Uri.joinPath(root, ...folder, "package.json")
        );
        return JSON.parse(new TextDecoder().decode(bytes)) as Manifest;
      } catch {
        return null;
      }
    })
  );
  // The nearest one is the file's own project.
  const nearest = manifests.find((manifest) => manifest !== null);
  return Object.keys({
    ...nearest?.dependencies,
    ...nearest?.devDependencies,
  });
};

const chosenFramework = async (
  document: vscode.TextDocument
): Promise<Framework> => {
  const setting = vscode.workspace
    .getConfiguration("heroiconsAnimated", document)
    .get<string>("framework");
  return (
    FRAMEWORKS.find((framework) => framework === setting) ??
    frameworkOf(document.languageId, await dependenciesOf(document.uri))
  );
};

/** Puts an icon at the cursor, with its import, or on the clipboard. */
export const insertIcon = async (icon: PickedIcon): Promise<void> => {
  const editor = vscode.window.activeTextEditor;
  if (!editor) {
    await vscode.env.clipboard.writeText(snippetOf(icon, "svg").text);
    vscode.window.showInformationMessage(
      `Copied ${icon.name} as SVG. Open a file to insert it there.`
    );
    return;
  }

  const { document, selections } = editor;
  const framework = await chosenFramework(document);
  const { statement, text } = snippetOf(icon, framework);
  const insertion =
    statement && importInsertion(document.getText(), framework, statement);
  await editor.edit((edit) => {
    for (const selection of selections) {
      edit.replace(selection, text);
    }
    if (insertion) {
      edit.insert(document.positionAt(insertion.offset), insertion.text);
    }
  });
  await vscode.window.showTextDocument(document, editor.viewColumn);
};

const html = (webview: vscode.Webview, media: vscode.Uri): string => {
  const nonce = randomUUID();
  const uri = (file: string) =>
    webview.asWebviewUri(vscode.Uri.joinPath(media, file));
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src ${webview.cspSource} 'nonce-${nonce}'; script-src 'nonce-${nonce}'" />
    <link href="${uri("picker.css")}" rel="stylesheet" />
    <style nonce="${nonce}">
      :root {
        --picker-hover: var(--vscode-toolbar-hoverBackground);
        --picker-muted: var(--vscode-descriptionForeground);
        --picker-focus: var(--vscode-focusBorder);
      }
      .search { background: var(--vscode-input-background); border-color: var(--vscode-input-border, transparent); color: var(--vscode-input-foreground); }
    </style>
    <title>Heroicons Animated</title>
  </head>
  <body>
    <input aria-label="Search icons" class="search" placeholder="Search icons" type="search" />
    <p aria-live="polite" class="count"></p>
    <div class="grid"></div>
    <script nonce="${nonce}">
      const vscode = acquireVsCodeApi();
      globalThis.onPick = (icon) => vscode.postMessage(icon);
    </script>
    <script nonce="${nonce}" src="${uri("icons.js")}"></script>
    <script nonce="${nonce}" src="${uri("picker.js")}"></script>
  </body>
</html>`;
};

export const activate = (context: vscode.ExtensionContext): void => {
  const media = vscode.Uri.joinPath(context.extensionUri, "media");
  context.subscriptions.push(
    vscode.window.registerWebviewViewProvider(VIEW, {
      resolveWebviewView: ({ webview }) => {
        webview.options = { enableScripts: true, localResourceRoots: [media] };
        webview.html = html(webview, media);
        webview.onDidReceiveMessage(insertIcon);
      },
    }),
    vscode.commands.registerCommand("heroiconsAnimated.insert", insertIcon)
  );
};
