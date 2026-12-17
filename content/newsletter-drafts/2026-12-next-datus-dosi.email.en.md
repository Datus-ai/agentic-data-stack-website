# Next biweekly digest: Datus Agent and DOSI sections

Editorial draft for the next issue. These are catch-up items released December 10–11, already inside the previous issue’s date window but not covered there. Keep their original release dates when selecting the next issue’s coverage. This file is not published or sent automatically.

## Data Agents

### Datus Agent 0.4.7 connects more data sources and refines semantic modeling

[Datus Agent 0.4.7](https://github.com/Datus-ai/Datus-agent/releases/tag/v0.4.7), released December 11, adds Databricks SQL, SQL Server and MongoDB adapters; MongoDB SQL is read-only and limited to one collection. Semantic modeling adopts Ossie 0.3 and DOSI 0.2.3, with conversational follow-ups and per-model changes. Upgraders should review the release’s token-authentication changes for standalone API, web and network MCP services.

[Explore Datus Agent](<https://agenticdatastack.org/resources/data-agents/datusai?via=biweekly-newsletter>), then see how [DOSI](<https://agenticdatastack.org/resources/semantic-layer/dosi?via=biweekly-newsletter>) supplies semantic query execution. The [Lakeshore demo](https://github.com/Datus-ai/lakeshore-retail-dosi-demo) provides local DuckDB data and a retail investigation to explore.

## Semantic Layer

### DOSI 0.2.3 updates the planner and portable semantic models

The [DOSI 0.2.3 release notes](https://dosi.datus.ai/release-notes/#023) describe a new default planner and Ossie 0.3 portable expressions. Unsupported warehouse calculations fail before execution. Upgrade notes also cover changed NULL-group behavior and model migration; review them before switching existing workloads. [PyPI records 0.2.3 on December 10](https://pypi.org/project/dosi-engine/0.2.3/), while [Python package 0.2.4](https://pypi.org/project/dosi-engine/0.2.4/) followed December 14; do not infer additional feature changes from that package number.

[Read the DOSI profile](<https://agenticdatastack.org/resources/semantic-layer/dosi?via=biweekly-newsletter>) or try the [local Lakeshore example](https://github.com/Datus-ai/lakeshore-retail-dosi-demo). Its saved dashboard/report outputs can be explored locally; fresh semantic queries require installing DOSI as described in the README.

[Subscribe to the biweekly digest](<https://agenticdatastack.org/newsletter?via=biweekly-newsletter>) for selected Data Agent releases and practical insights.
