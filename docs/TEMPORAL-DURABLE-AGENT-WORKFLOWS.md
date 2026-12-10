# Temporal for durable Data Agent workflows

Reviewed December 10, 2026 against first-party documentation, the MIT server/CLI repositories and official Skills. CLI baseline: `v1.10.2`; server baseline: `v1.32.3`. These are independently versioned components.

## Directory scope

The canonical profile is `/resources/scheduler/temporal` in English and Chinese. It also appears under Agent Frameworks as a durable runtime beneath supported SDK integrations. The application still supplies the agent loop, model choices and business policies.

No Agent Memory, Sandbox or Ontology membership is inferred. Execution history supports recovery, which differs from retrieval of reusable memories or domain concept modeling. Existing Stack blocks do not have a durable-runtime block, so the entry uses the Agent Infra and Modern Data Stack layers without inventing an unrelated capability tag.

## Verified boundaries

- Deterministic Workflows replay recorded history. Put nondeterministic external operations, including model calls, in Activities. Activity retries differ from retrying an entire Workflow Execution.
- Recorded completed Activities are not re-executed during replay, but an Activity whose completion was not recorded may execute again. External writes need application-level idempotency; this is not an exactly-once side-effect guarantee.
- Durable approval waits use application-defined messages and decisions. They do not replace authorization of the reviewer or write target.
- A local development Service and application Workers are separate processes. The server example binds to loopback and keeps local history in a named SQLite file. It is an evaluation environment, not a production recipe.
- The operational MCP server is pre-release and not production-ready. It reads configured backends by default; selected Workflow starts require explicit opt-in. The OAuth documentation MCP searches Temporal material and is a separate interface.
- The linked `temporal-developer` and `temporal-cloud` files are genuine official Skills. Preview Ops/Serverless Skills are not silently presented as stable integrations.
- MIT describes the server/CLI source. Temporal Cloud is a commercial managed service; SDK/integration licenses and hosted features are checked separately.

Sources are recorded in `content/project-research-sources.json`. The official brand mark is documented in `docs/ASSET-SOURCES.md`. The profile links to the evaluation framework, agent frameworks and memory-boundary guide; these are learning paths, not claimed product integrations.

## Validation scope

Use a fresh production export, designer integration, internal-link audit and existing discovery/profile/offering/sharing/comparison checks. Inspect both languages at desktop/mobile widths, both directory memberships, layer and project-type filters, canonical links and no-JavaScript content. CLI flags are checked against the published `internal/temporalcli/commands.gen.go` definitions and docs. No vendor Workflow, model call, Cloud account or MCP deployment was executed.

The branch targets main independently. No unmeasured static comparison pair URLs are generated.
