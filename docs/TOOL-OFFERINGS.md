# Product and project labels

The English and Chinese directory, category cards, profile heroes, profile sidebars and comparison summaries use one offering classification. The directory's existing type selector filters these classifications and keeps the selection in the URL.

`content/tool-offerings.json` records a dated classification, license scope, first-party source and bilingual edition note for every current tool. Labels refer to the listed project or product, not the vendor as a whole:

- **Open-source project:** the listed project has an open-source license. An accompanying note distinguishes commercial enterprise or hosted editions where relevant.
- **Commercial product:** the entry covers a commercial platform/service or separately licensed product. An open-source SDK, MCP client or companion project does not make the complete service open source. Free tiers do not change this label.
- **Source-available:** the reviewed public code has license restrictions; it is not presented as an unrestricted open-source project.

Review date: 2026-12-09. Official repository license files were checked for projects with public source; product sources describe service scope. Airbyte and Phoenix currently use Elastic-2.0. Correct the previous Airbyte MIT label. DOSI is an Elastic-2.0 distributed runtime; its open model format does not establish an open-source runtime. dbt Semantic Layer, Zep and Composio are labeled by their service scope, independently of MetricFlow/dbt MCP, Graphiti and Composio SDK licenses. Deepnote's local Apache-2.0 project is distinguished from Deepnote Cloud.

Missing classifications do not silently default to commercial or open source. `toolOffering` accepts a future entry with a specific recognized open license and a project-level GitHub repository; otherwise export fails until the entry is reviewed. This also lets the independent NVIDIA Auto Ontology entry show its Apache-2.0 project label regardless of PR merge order.

No subscription, analytics, form submission or download behavior changes. Classification records describe the reviewed sources, not a certification of every package or a claim that all vendor features share the same license.
