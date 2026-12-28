import { mkdir, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";

import type { SkillBundle } from "./api.js";
import { pathExists } from "./project.js";

/** Where each agent reads project skills from, relative to the project. */
export const SKILL_AGENTS = {
  agents: ".agents/skills",
  claude: ".claude/skills",
  cursor: ".cursor/skills",
} as const;

export type SkillAgent = keyof typeof SKILL_AGENTS;

export const DEFAULT_SKILL_AGENT: SkillAgent = "agents";

export const isSkillAgent = (name: string): name is SkillAgent =>
  Object.hasOwn(SKILL_AGENTS, name);

const NAME_RE = /^[a-z0-9][a-z0-9-]*$/u;

export type SkillInstall = {
  name: string;
  version: string;
  /** The skill's folder, absolute. */
  dir: string;
  files: number;
  /** Whether an earlier install was replaced. */
  updated: boolean;
};

/**
 * Writes the skill to `<skillsDir>/<name>`, replacing an earlier install
 * whole so files a newer version dropped go too. The files land in a sibling
 * folder first and take the skill's place only once every one is written, so
 * a failed download or write leaves the earlier install as it was. The earlier
 * install is kept as `<name>.previous` until the new one is in place.
 */
export const installSkill = async (
  skill: SkillBundle,
  skillsDir: string
): Promise<SkillInstall> => {
  if (!NAME_RE.test(skill.name) || skill.files.length === 0) {
    throw new Error("The server sent a skill this version can't install.");
  }
  const dir = path.join(skillsDir, skill.name);
  const staging = `${dir}.download-${process.pid}`;
  const backup = `${dir}.previous`;
  const targets = skill.files.map((file) => {
    const target = path.resolve(staging, file.path);
    if (
      path.isAbsolute(file.path) ||
      !target.startsWith(`${staging}${path.sep}`)
    ) {
      throw new Error(
        `The server sent a skill file outside its folder: ${file.path}`
      );
    }
    return { content: file.content, target };
  });
  await rm(staging, { force: true, recursive: true });
  try {
    await Promise.all(
      targets.map(async ({ content, target }) => {
        await mkdir(path.dirname(target), { recursive: true });
        await writeFile(target, content);
      })
    );
    const updated = await pathExists(dir);
    if (updated) {
      await rm(backup, { force: true, recursive: true });
      await rename(dir, backup);
    }
    try {
      await rename(staging, dir);
    } catch (error) {
      if (updated) {
        await rename(backup, dir);
      }
      throw error;
    }
    await rm(backup, { force: true, recursive: true });
    return {
      dir,
      files: skill.files.length,
      name: skill.name,
      updated,
      version: skill.version,
    };
  } finally {
    await rm(staging, { force: true, recursive: true });
  }
};
