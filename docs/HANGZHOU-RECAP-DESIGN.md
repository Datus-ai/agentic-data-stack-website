# Hangzhou archive design baseline

Page-specific application of the [website design standards](DESIGN-STANDARDS.md). Read the shared standards first; the event hero and ticket are archive-page conventions.

The event detail and recap routes reuse the same archived-event content and the original designer ink hero, skyline/timeline and ticket. The completed-event ticket points to resource requests. The group photograph remains in the article; recording, article figures, agenda and speaker links are retained.

- Keep Agentic Data Stack together in the heading; use stepped 56/44/36px hero sizes and the existing 28px token for main-page secondary headings.
- Align the hero, article and agenda wrappers to the shared site-width edge. Let the article use that shared width so its text and figures do not leave an empty right-hand column.
- Use paper/surface/transparent backgrounds and existing radius tokens; retain circular portraits. Resource controls use the control radius, panels the card radius.
- Use localized long dates and the same Language label across these event/resource surfaces. Show the image enlargement hint once; individual images remain linked and accessibly labeled.
- Put the resource form first in DOM/mobile reading order, with the collection alongside it on desktop. Keep at least 32px between the package preview and its following heading.
- Quote emphasis is typographic; orange remains available for meaningful signals and actions.

Verified in EN/ZH at 1440, 768, 390 and 360px: dark event identity on both routes, intact brand phrase, main h2 sizes, desktop alignment, no horizontal document overflow and native form fields. On the 390px Chinese resource page, the name input begins around 518px from the document top. The form still posts to Buttondown with the existing language/consent fields; no real submission was made.

This change does not resolve the separately reported missing verified portrait for Ran Panfeng.

The resource request page uses a single montage of the six original talk covers instead of the event group photograph. The preview is not a download link; the existing email request flow remains unchanged.
