# Embed the semantic layer teaching example

The existing English and Chinese example pages offer **Embed this interactive
example in a tutorial or blog** beneath their sharing controls. Select filters,
open that disclosure and copy the HTML. No account or API key is needed.

The generated iframe starts from those public time, status and region selections.
It uses the same fictional data, deterministic model, SQL and validation as the
full teaching page. An explicit `embed=1` inside a frame enables the compact
shell. Opening that URL as a normal page keeps the complete website layout.
Canonical URLs, language alternatives and sitemap entries remain unchanged.

The compact shell retains visible community attribution and reader-initiated
links to the complete explanation and the biweekly newsletter. The first link
preserves the current selections. No form, recipient identifier or private query
value is added to the frame or return links. No parent-page URL is collected.

The iframe uses `referrerpolicy="no-referrer"`, lazy loading and an accessible
localized title. Its default height is 1000px; publishers can adjust that height
to fit their layout. The frame has its own scroll area. Definition and SQL
disclosures start collapsed, while results and controls remain available. We do
not exchange `postMessage` traffic with publishers or resize their pages.

The website's shared analytics loader exits in every frame. It neither loads
GA4 nor writes attribution in a framed page. Deliberately opened top-level
return links use fixed `community_embed` / `semantic_layer_example` labels for
the next native signup, following the existing 30-minute attribution window.
Frame views are not website UV or confirmed subscribers. See [analytics.md](analytics.md).

If JavaScript is unavailable, the original full static page is still readable.
The generated HTML remains available in a labeled textarea for manual copying.
Sites that remove iframes can instead use the existing share link. This does not
grant permission to publish on another platform on the community's behalf.

Maintain the model in `public/semantic-layer-example-model.mjs`, markup in
`components/resources/SemanticLayerExample.tsx`, shared interactive behavior in
`public/semantic-layer-example.mjs`, and safe link construction in
`public/semantic-layer-example-embed.mjs`. The designer build exports these
assets and includes their contents in the example's cache revision.
