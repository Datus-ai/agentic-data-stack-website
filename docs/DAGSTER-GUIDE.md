# Dagster tool page review

Reviewed December 4, 2026 against the official documentation (latest docs displayed Dagster 1.13.31). The existing `/resources/scheduler/dagster` and Chinese counterpart retain their URLs and shared designer layout. This is a documentation-checked guide; no Dagster instance, account, MCP connection or pipeline was runtime-tested.

The page separates three workflows: local project development with `dg`, access to a running OSS deployment through GraphQL, and hosted Dagster+ MCP operations. The skill provides agent instructions and does not by itself authenticate or connect an MCP client.

| Claim | Official evidence and boundary |
| --- | --- |
| Assets and execution | [Concepts](https://dagster.io/docs/getting-started/concepts): assets describe data and dependencies; jobs select assets or contain a graph of ops. Keep asset orchestration distinct from a task-only scheduler. |
| Current install | [Installation](https://dagster.io/docs/getting-started/installation): Python 3.11+, `pip install dagster dagster-webserver dagster-dg-cli`. Installing tools does not scaffold a project or start a service. |
| CLI choice | [Dagster CLI](https://dagster.io/docs/api/clis/cli): `dagster` is superseded but remains available; use `dg` for new workflows. [dg configuration](https://dagster.io/docs/api/clis/dg-cli/dg-cli-configuration) describes project/workspace prerequisites. |
| Agent verification | [Quickstart](https://dagster.io/docs/getting-started/quickstart) and [dg reference](https://dagster.io/docs/api/clis/dg-cli/dg-cli-reference): `dg list defs` and `dg check defs` inspect/load definitions. These are separate from executing assets and checking resulting data. `dg dev` starts a local development instance. |
| Scheduling | [Schedules](https://dagster.io/docs/guides/automate/schedules) and [troubleshooting](https://dagster.io/docs/guides/automate/schedules/troubleshooting-schedules): cron, default UTC, `execution_timezone`, enabled schedules and an active OSS daemon. |
| Declarative automation | [Declarative Automation](https://dagster.io/docs/guides/automate/declarative-automation): `AutomationCondition` uses asset/dependency state; enable the automation condition sensor. |
| OSS API access | [GraphQL](https://dagster.io/docs/api/graphql): a running webserver serves `/graphql`; queries and execution mutations are documented. The API is evolving, largely used by the webserver, and may have breaking changes. |
| Hosted MCP | [Dagster+ MCP](https://dagster.io/docs/getting-started/ai-tools/dagster-mcp): Dagster+ only, Beta, existing deployment, US/EU hosted endpoints. OAuth follows user permissions; header authentication uses a user token and organization. A service user can have separate permissions. This setup is not a self-hosted OSS MCP deployment guide. |
| Dagster+ CLI access | [Configure dg for Dagster+](https://dagster.io/docs/api/clis/dg-cli/configuring-dagster-plus): authenticate and select the appropriate organization/deployment; distinguish these operations from local project commands. |
| Agent skill | [Dagster skills](https://dagster.io/docs/getting-started/ai-tools/skills) and [official repository](https://github.com/dagster-io/skills): `dagster-expert` is the maintained skill; the current plugin is named `dagster`. Standalone skill installation does not configure MCP. |
| Managed features | [Alerts](https://dagster.io/docs/guides/observe/alerts) are Dagster+ features. [Dagster+ AI](https://dagster.io/docs/guides/labs/dagster-ai) is a limited early access preview, not a generally available OSS capability. |

Do not replace the MCP source with the old `/blog/dagsters-mcp-server` URL: it now redirects to a different article. Do not infer unsupported OSS MCP availability from the main source repository or list all remote tools from an older capability table. The page gives the current access requirements and links readers to the maintained reference.

Validation uses the static build and project-detail export checks. Local preview is served with `scripts/preview-designer.py`; no newsletter submission or external publishing is part of this change.
