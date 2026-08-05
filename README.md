# GitButler source-control plugin

Proof-of-concept standalone source-control plugin. GitButler remains behind an injected client boundary; the plugin owns status/branch normalization and validates mutation inputs before calling the SDK.

The initial contribution targets status, branches, conflict visibility, and a project panel, matching [upstream issue #4920](https://github.com/pingdotgg/t3code/issues/4920). Filesystem access is explicitly scoped to the selected project root and write access is separately visible in the install flow.

```sh
bun install
bun test
bun run typecheck
```
