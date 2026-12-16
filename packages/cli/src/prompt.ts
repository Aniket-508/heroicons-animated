import { on } from "node:events";
import { createInterface } from "node:readline";

/** The first line on stdin, or "" when it closes without one. */
const readLine = async () => {
  const lines = createInterface({ input: process.stdin });
  const first = await lines[Symbol.asyncIterator]().next();
  lines.close();
  return first.done ? "" : String(first.value);
};

/**
 * Asks for a secret. In a terminal the typed characters are not echoed;
 * piped in (`echo $KEY | heroicons-animated login`), the first line is read.
 * The question goes to stderr so stdout stays clean for scripts.
 */
export const promptSecret = async (question: string) => {
  const { stdin, stderr } = process;
  if (!stdin.isTTY) {
    const line = await readLine();
    return line.trim();
  }
  stderr.write(question);
  // Raw mode hands over every key as typed, so Enter, Backspace and Ctrl-C
  // are handled here rather than echoed by the terminal.
  stdin.setRawMode(true);
  stdin.setEncoding("utf-8");
  let value = "";
  try {
    for await (const [chunk] of on(stdin, "data")) {
      for (const char of String(chunk)) {
        if (char === "\r" || char === "\n" || char === "\u0004") {
          return value.trim();
        }
        if (char === "\u0003") {
          throw new Error("Cancelled.");
        }
        value =
          char === "\u007F" || char === "\b"
            ? value.slice(0, -1)
            : value + char;
      }
    }
    return value.trim();
  } finally {
    stdin.setRawMode(false);
    stdin.pause();
    stderr.write("\n");
  }
};
