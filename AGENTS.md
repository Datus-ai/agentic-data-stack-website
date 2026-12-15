# Website agent instructions

Scope: the entire Agentic Data Stack website repository.

## Required reading before changing UI

1. Read [Website design standards](docs/DESIGN-STANDARDS.md). These are the current designer baseline and owner-confirmed corrections, and apply to every new page and every changed component.
2. Inspect the matching existing page/component and the production theme in `scripts/designer-theme/assets/site.css`; include the integrated overrides in `app/globals.css` when relevant.
3. For Chinese copy or typography, follow [Chinese webfont maintenance](docs/CJK-FONT.md). For event archives, also read [the Hangzhou example](docs/HANGZHOU-RECAP-DESIGN.md).

## Implementation and review

- Reuse the shared shell, components, design tokens and interactions. Do not create a parallel palette, typography scale, card system or page-width convention.
- The final designer export is the visual reference. The original Next.js prototype and historical design-review notes are not alternative design systems.
- Make source changes in `app/`, `components/`, `content/`, or `scripts/designer-theme/`. Never fix generated `out/` or `.designer-source/` directly.
- Validate actual exported pages in both languages and at desktop/mobile widths using the checklist in the design standards. A successful build alone does not establish visual correctness.
- Check the user's actual preview URL and the branch served by that port before reporting a visual fix complete. Rebuild after changes; an older preview must not be presented as the reviewed version.
- Document intentional design changes and update the shared standards when the user or designer changes the baseline. Do not infer a universal rule from a one-page exception or copy a known legacy defect into a new page.
- Keep independent requests on separate `codex/` branches and PRs, with English PR descriptions. The owner reviews/merges unless explicitly authorizing a merge; an authorization for named PRs does not authorize unrelated merges or bypassing branch protection.

[`agent.md`](agent.md) is a compatibility entry point to this file. Keep the detailed visual rules in one place: `docs/DESIGN-STANDARDS.md`.

## Newsletter preparation

Before creating or updating a newsletter draft, follow [Newsletter return links](docs/NEWSLETTER-RETURN-ATTRIBUTION.md) to prepare its website text links and review the resulting Markdown. Do not modify images or already-sent emails. Draft preparation does not authorize sending or external publication.
