export type ButlerFile = { path: string; state: "added" | "modified" | "deleted" | "conflicted" | "untracked" };
export type ButlerStatus = { branch: string; files: readonly ButlerFile[]; ahead: number; behind: number; hasConflicts: boolean };
export type ButlerBranch = { name: string; current: boolean; remote?: string };

export type GitButlerClient = {
  status(projectRoot: string): Promise<unknown>;
  branches(projectRoot: string): Promise<unknown>;
  createBranch(projectRoot: string, name: string): Promise<unknown>;
};
