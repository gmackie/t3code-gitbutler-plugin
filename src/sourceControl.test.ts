import { describe, expect, test } from "bun:test";
import { createSourceControl, normalizeStatus } from "./sourceControl.ts";

describe("GitButler source-control boundary", () => {
  test("normalizes tolerant status data and derives conflicts", () => {
    expect(normalizeStatus({ branch: "feature/x", ahead: 2, behind: 1, files: [{ path: "a.ts", state: "modified" }, { path: "b.ts", state: "conflicted" }] })).toEqual({ branch: "feature/x", ahead: 2, behind: 1, hasConflicts: true, files: [{ path: "a.ts", state: "modified" }, { path: "b.ts", state: "conflicted" }] });
  });

  test("validates branch creation at the plugin boundary", async () => {
    const calls: string[] = [];
    const sourceControl = createSourceControl({ status: async () => ({}), branches: async () => [], createBranch: async (_root, name) => { calls.push(name); } });
    await sourceControl.createBranch("/repo", "feature/one");
    expect(calls).toEqual(["feature/one"]);
    expect(() => sourceControl.createBranch("/repo", "../escape")).toThrow("Invalid branch name");
  });
});
