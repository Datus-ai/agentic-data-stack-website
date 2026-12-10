# Dagster and Airflow comparison

The existing `/compare-tools/apache-airflow-vs-dagster` pair has a complete English and Chinese selection guide in `content/comparison-guides.json`, reviewed December 10, 2026. Its research notes are in `content/research/dagster-airflow-2026-12-10.json`. No new pair or index route is added.

The guide covers task and asset scheduling, dbt, testing, recovery, human approval, deployment costs and progressive migration. The finance repair diagram and acceptance contract are original design illustrations, not executed integrations or benchmarks.

Keep these boundaries explicit when refreshing it:
- Airflow core and separately released providers have different version requirements.
- The Common AI MCP client, Astronomer-maintained Airflow MCP server, and Dagster+ MCP server have distinct roles and maintainers. Dagster+ MCP is marked Beta in its docs and Preview on pricing.
- A Dagster asset check is a quality check, not authenticated human authorization. Blocking downstream work requires explicit configuration.
- Treat self-managed open-source orchestration, Astro and Dagster+ as separate deployment choices. Use current price inputs, not an untested price winner.

Refresh primary sources and both locales together before changing a capability claim. The shared comparison-guide renderer supplies navigation, citations, the original diagram, FAQ and existing dropdown controls.
