# Letta Agent Memory profile review

Reviewed December 17, 2026. The profile keeps its existing canonical URL and Agent Memory membership; it does not add a duplicate Letta Code catalog entry or infer additional categories from the company’s wider portfolio.

## Corrections

- The official letta repository directs current development to letta-code. Its archive branch retains the historical V1 API server. The migration notice was already present at upstream commit 8816d3a8516893bfdc0fa14bfb1235226012e295 (October 18); this website review date is not a new vendor release date.
- The current runtime provides the terminal client and App Server. Installing the package does not launch either; `letta` and `letta server` have distinct purposes.
- Current documentation describes agent-owned, git-backed MemFS. The Agent SDK is linked directly; the old quickstart URL is not presented as an API reference.
- Inbound hosted MCP delegation is distinguished from outbound tools attached to an SDK session. The hosted endpoint uses bearer authentication and documents tool execution without approval prompts. SDK MCP connections execute through the host process and are session-scoped.
- Letta Code Skills may be scoped to an agent, project or computer. Portable instructions do not provide database credentials or guarantee equivalent tools across machines.
- The active runtime license is Apache-2.0 with a brand-assets exclusion; Letta Cloud remains a separate commercial offering. No asset is newly copied in this change.

The bilingual profile reuses the existing compact hero, features, command examples, reference cards, integration sidebar, related guides and newsletter form. No shared UI or form behavior changes.

## Evidence and limits

Primary sources are recorded under `letta` in content/project-research-sources.json. The two displayed commands are documented examples. The CLI, App Server, hosted MCP endpoint, model providers and cloud sync were not executed. Website build and browser checks establish rendering and links, not vendor runtime correctness or traffic gains.
