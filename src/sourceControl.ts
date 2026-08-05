import type { ButlerBranch, ButlerFile, ButlerStatus, GitButlerClient } from "./types.ts";

export function normalizeStatus(input: unknown): ButlerStatus {
  const value = input && typeof input === "object" ? input as { branch?: unknown; files?: unknown; ahead?: unknown; behind?: unknown } : {};
  const files = Array.isArray(value.files) ? value.files.flatMap((row): ButlerFile[] => {
    if (!row || typeof row !== "object") return [];
    const file = row as { path?: unknown; state?: unknown };
    if (typeof file.path !== "string") return [];
    const state = ["added", "modified", "deleted", "conflicted", "untracked"].includes(String(file.state)) ? file.state as ButlerFile["state"] : "modified";
    return [{ path: file.path, state }];
  }) : [];
  return { branch: typeof value.branch === "string" ? value.branch : "HEAD", files, ahead: number(value.ahead), behind: number(value.behind), hasConflicts: files.some((file) => file.state === "conflicted") };
}

export function normalizeBranches(input: unknown): readonly ButlerBranch[] {
  return (Array.isArray(input) ? input : []).flatMap((row): ButlerBranch[] => {
    if (!row || typeof row !== "object") return [];
    const value = row as { name?: unknown; current?: unknown; remote?: unknown };
    if (typeof value.name !== "string") return [];
    return [{ name: value.name, current: value.current === true, ...(typeof value.remote === "string" ? { remote: value.remote } : {}) }];
  });
}

export function createSourceControl(client: GitButlerClient) {
  return {
    status: async (root: string) => normalizeStatus(await client.status(root)),
    branches: async (root: string) => normalizeBranches(await client.branches(root)),
    createBranch: (root: string, name: string) => {
      if (!/^[A-Za-z0-9._/-]+$/.test(name) || name.startsWith("/") || name.endsWith("/") || name.split("/").includes("..")) throw new Error("Invalid branch name");
      return client.createBranch(root, name);
    },
  };
}

function number(value: unknown): number { return typeof value === "number" && Number.isFinite(value) ? Math.max(0, Math.floor(value)) : 0; }
