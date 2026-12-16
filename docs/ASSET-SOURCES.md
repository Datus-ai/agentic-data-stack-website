# Organization logo sources

Retrieved on 2026-11-09 for the co-initiator list supplied by the owner:

- DatusAI: `https://datus.ai/logo_light.svg` (referenced by the official homepage). The light website preview displays the original `datus.svg`. The retained `datus-white.svg` is a monochrome white variant previously requested for the dark background.
- NebulaGraph: `https://framerusercontent.com/images/KAMMnft1Qu5IeTvDp0a8tmLTQf4.svg` (referenced by `https://www.nebula-graph.io`). Official icon displayed beside the organization name.
- StarRocks: `https://github.com/StarRocks/starrocks/blob/main/docs/docusaurus/static/img/logo.svg`. Official icon displayed beside the organization name.

Existing community logo and architecture illustrations are retained from the repository. No generated partner logos, testimonials, or attendance statistics are used.

- Homepage reference architecture: SVG captured from the public `https://agenticdatastack.org/` homepage on 2026-11-11, with the label “Agentic Data Stack reference architecture”. Preserved without changes to its content in `public/images/agentic-data-stack-reference.svg`; retained as a source reference. The “What is Agentic Data Stack” section explains its four-layer hierarchy through bilingual scroll-driven narrative and responsive HTML/CSS visuals in `ArchitectureDiagram.tsx`. The hero retains its original animated three-layer illustration.

## Rill (December 10, 2026)

`public/images/projects/rill.svg` is the unchanged official Rill light-theme logo from the reviewed release: https://github.com/rilldata/rill/blob/v0.93.0/docs/static/img/rill-logo-light.svg .

## Illustrative community scenes

The owner requested synthetic activity photos for the homepage community introduction and About meeting section. `public/images/community/meetup-*-illustration.jpg` are AI-generated fictional technical meetup scenes, not photographs of an actual event. The owner requested removing the visible illustration note. Image alt text and the source metadata still identify the assets as AI-generated illustrations. These assets are never used in event recaps. Replace their entries in `components/community/CommunityPhotos.tsx` with approved real photos when available and remove `illustrative: true` only for real photographs.

- Speaker portraits `hejingke.png` and `limin.png`: supplied by the owner on 2026-11-15 and assigned to the named speakers. Original image contents retained; the existing website CSS displays them as circular avatars.

## Querio tool logo (2026-12-10)

`public/images/projects/querio.svg` is the unchanged blue official mark from `https://querio.ai/_astro/footer-logo.qN_YWaHp.svg`, referenced by the product homepage. The official white variant was not used on the light card background.

## Hangzhou event recap (2026-12-01)

Seven event photographs supplied by the site owner: bonjour.jpg, starrocks.jpg, 何京珂.jpg, 合照.jpg, 现场答疑.jpg, 赵恒.jpg, 张晨.jpeg. Web copies in public/images/events/hangzhou-2026 are resized/compressed originals, without generated content. Photo-to-speaker mapping follows the owner's filenames.

The Datus business-context article is an editorial summary of the owner-supplied 130-page ADS-hangzhou-ppt(1).pdf (Datus section begins page 32); it is not a verbatim transcript. Other talks have agenda-based highlights until long-form articles are supplied. The combined PDF is not published in the static output.

The Hangzhou event's Chinese long-form recap and title were supplied by Zhao Heng via the site owner on 2026-12-01 (pasted text). The author’s prose is retained with section headings; export-only labels, empty image placeholders and captions without supplied figures are omitted. Author attribution appears on the page. Third-party product claims and reported case results are presented as the author's event recap, not independently verified benchmarks. No diagram images were supplied with that text.

### Recap figures restored from supplied PDFs (2026-12-01)

Placement reference: owner-supplied `Agent需要怎样的 Data Stack？AgenticDataStack 杭州站总结.pdf`, 9 pages. Nine figures were exported from the owner-supplied combined slides `ADS-hangzhou-ppt(1).pdf` as full-page WebP images, with no generated diagrams or substantive edits. Physical PDF page numbers: 5 (Snowflake), 22 (Table Pruning), 42 (derived concept), 74 (OntoReason), 81 (graph computation), 90 (occupation definitions), 111 (online/offline memory), 121 (memsearch), 4 (Ossie Mapping/Rules/Relation). Positions follow the reference article's captions. Same figures are used in English with translated captions; slide text stays in its original language. Public assets: public/images/events/hangzhou-2026/recap/. Full PDF download remains part of the resource request flow.

The owner clarified that the first article figure was a two-slide sequence hidden by the static article export. Added physical slide PDF page 6 (Databricks Genie Ontology) directly after page 5 (Snowflake), with separate, accurate bilingual captions. The recap now contains ten figures.

## Streamkap tool logo (2026-12-10)

Original icon from `https://streamkap.com/images/streamkap-icon.svg`, referenced on the official homepage. Stored unchanged at `public/images/projects/streamkap.svg` to identify the listed product. No generated or substituted brand mark.

## Complete Hangzhou slide download (owner-authorized, 2026-12-01)

The owner subsequently requested that the complete meetup PDF be hosted in the public website repository. `public/downloads/hangzhou-2026-slides.pdf` is a byte-for-byte copy of the owner-supplied `ADS-hangzhou-ppt(1).pdf` (130 pages). It is now intentionally public through the fallback download and replaces the earlier private-storage plan. Earlier notes saying the complete PDF was not published describe the prior implementation.

## Temporal (December 10, 2026)

`public/images/projects/temporal.png` is the unchanged official organization mark used by the Temporal server README. Source: https://avatars.githubusercontent.com/u/56493103?s=320 ; placement verified at https://github.com/temporalio/temporal/blob/main/README.md .

## Catalog tool logos (2026-12-10)

- DataHub: original SVG from `datahub-project/datahub`, `datahub-web-react/public/assets/logos/datahublogo.svg`; stored as `public/images/projects/datahub.svg`.
- OpenMetadata: original monogram from `open-metadata/OpenMetadata`, `openmetadata-ui/src/main/resources/ui/src/assets/svg/logo-monogram.svg`; stored as `public/images/projects/openmetadata.svg`.

Both are used unchanged to identify the corresponding tools.

## Graphiti (December 10, 2026)

`public/images/projects/graphiti.png` is the unchanged Zep brand mark used by the official Graphiti README, not a newly invented separate Graphiti logo. Source: https://github.com/user-attachments/assets/119c5682-9654-4257-8922-56b7cb8ffd73 ; placement verified at https://github.com/getzep/graphiti/blob/main/README.md .

## Hangzhou resource package preview (December 11, 2026)

`public/images/events/hangzhou-2026/slides-preview.webp` combines physical pages 1, 9, 32, 55, 88 and 107 of the owner-supplied, repository-hosted `public/downloads/hangzhou-2026-slides.pdf`. The six original talk covers are rendered proportionally without content edits, on the website surface color with a collection label. The complete collection contains 130 Chinese-language pages. This preview replaces the event group photograph on the resource request page; it does not provide a direct download action.

## English localization of Hangzhou recap slides (December 11, 2026)

The ten English recap figures correspond to physical pages 5, 6, 22, 42, 74, 81, 90, 111, 121 and 4 of the supplied `hangzhou-2026-slides.pdf`, in article order. Eight English WebP siblings live in `public/images/events/hangzhou-2026/recap/`; the two memory figures reuse the existing translations in `public/images/guides/agent-memory/`. Chinese article images and the complete source PDF remain unchanged.

Only Chinese text is localized. Editable PDF pages retain their vector objects, background images, embedded architecture diagrams, logos, code and numbers; English text occupies the original positions with type scaled to fit. On the rasterized MirrorShip page, translations cover defined text regions while the SQL, table-pruning graph, connectors and logos stay intact. For the NebulaGraph computation slide, Chinese UI text is translated within the three original screenshot images; screenshot placement, result rows, code, parameter values and the remaining pixels are preserved. Original screenshot occlusion remains.

The line-by-line translation manifests and reproducible authoring utility are `scripts/assets/recap-slide-translations.json`, `scripts/assets/recap-raster-translations.json` and `scripts/translate-recap-slides.py`. It requires PyMuPDF, the installed Arial fonts and the website's existing Sharp dependency. Normal site builds consume the checked-in WebP files and do not need the authoring dependencies. Generated-redrawing trials were rejected; none are used on the website.

## December 2026 biweekly digest (December 11, 2026)

Four original, unmodified PNG product figures are stored in `public/images/blog/biweekly-digest/`. Both article languages use the original English product interfaces with localized alt text and captions. Full-size links open the local originals; announcement links are attached to relevant words in body prose. Exact upstream image URLs, dimensions and SHA-256 values are recorded in `content/digest-image-sources.json`.

- `2026-12-databricks-composable-metrics.png`: Databricks — https://www.databricks.com/blog/beyond-semantic-model-composable-metrics-ai-agents
- `2026-12-cube-certified-content.png`: Cube — https://cube.dev/changelog/2026-12-04-changelog-certification-and-governance
- `2026-12-hex-evals.png`: Hex — https://learn.hex.tech/changelog/2026-12-08
- `2026-12-llamaparse-evaluate.png`: LlamaParse — https://www.llamaindex.ai/blog/introducing-evaluate-run-your-own-document-ai-evals

## December 16 tool additions

Official publisher icons identify Aiven Context (Aiven), MCP Console (Posit), Grafana Cloud Agent Observability (Grafana), and Gedo Memory (GedoLabs). No separate product-specific logo was invented; original image bytes are retained.

- `public/images/projects/aiven-context.png`: https://avatars.githubusercontent.com/u/14290521?v=4
- `public/images/projects/mcp-console.png`: https://avatars.githubusercontent.com/u/107264312?v=4
- `public/images/projects/gedo-memory.png`: https://avatars.githubusercontent.com/u/304062840?v=4
- `public/images/projects/grafana-agent-observability.png`: https://avatars.githubusercontent.com/u/7195757?v=4
