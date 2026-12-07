# Community tool submissions

The tools directory offers two ways to propose an entry: a GitHub issue with a prefilled Markdown draft or a copyable prompt for the contributor's agent. Both use `content/tool-submission-fields.json`; `lib/tool-submissions.ts` supplies current categories and Stack blocks. The product-updates field is optional. The other sections require either supported content or an explicit, sourced availability note where a feature does not apply.

## Contributor entry points

- English directory: `/agentic-data-tools#submit-tool`
- Chinese directory: `/zh/agentic-data-tools#submit-tool`
- Each tool profile links back to the submission section.
- GitHub forms: `.github/ISSUE_TEMPLATE/tool-entry-en.yml` and `tool-entry-zh.yml`.
- Downloadable prompts: `/contribute/tool-entry-agent-en.txt` and `tool-entry-agent-zh.txt`.

The repository has public Issues enabled. The website link embeds a compact, editable Markdown template in the issue URL, so the draft is available even before this PR is merged. Native Issue Forms also include editable text scaffolding; GitHub loads those forms from the default branch after merge. The website does not send credentials or create issues itself. An agent uses the contributor's existing GitHub access after the contributor approves the completed draft; without access, it returns the draft and manual form link.

## Keeping both paths aligned

Edit the checklist or `lib/tool-submissions.ts`, then run:

```sh
npm run generate:tool-submissions
node scripts/generate-tool-submissions.cjs --check
```

The normal site build also regenerates the committed forms and text downloads. Category and block choices come from the same catalog/taxonomy used by the directory. The website issue body and native forms use the same field checklist. The page preview, clipboard text and text download are generated from the same prompt function. Do not edit generated files directly.

## Mapping a submission to a complete tool page

| Submission section | Website destination / editorial action |
| --- | --- |
| Tool name and official URL | Name, stable slug, website and canonical owning category. Check for an existing tool before adding a new record. |
| Overview and use cases | Short directory description and compact hero overview in English and Chinese. Editors translate submissions in either language. |
| Logo and source | Verify the official asset, store it locally in `public/images/projects`, and set the project's logo. |
| Categories and capability evidence | Owning category, secondary `categorySlugs`, bilingual `categoryDescriptions`, availability limits and sources. Preserve one canonical tool record. Ontology membership additionally needs explicit `ontologyEvidence` with maturity, mode and sources. |
| Stack blocks | `stackBlocks` and derived `stackLayers`; for frameworks/protocols without an exact block, record the relevant layer from the provided evidence rather than inventing a block. |
| Technical features | English `mainFeatures` and matching Chinese features in `content/zh/project-details.json`. |
| Documentation and references | Main documentation/API URLs plus titled and described `externalLinks`. Keep Chinese reference descriptions aligned by index. |
| Project access and license | Repository link when available, license/commercial terms and official access information. Do not invent a source repository for a closed-source service. |
| CLI, MCP and Agent Skills | Support flags, CLI name/install/docs, MCP role/setup URL and official Skills links. Fill bilingual `integrationNotes` with limits and unsupported/unverified status. Never convert an unverified claim into a supported badge. |
| Installation and usage | Verified `commandExamples` with bilingual titles/descriptions and official sources when commands apply. Distinguish server startup from client access. For hosted-only tools, use actual onboarding instructions and reference links in the feature/integration sections; do not invent a CLI section. |
| Learning resources | Select the category's existing local learning paths; add sourced external tutorials to `externalLinks`. `relatedResources` currently expects local website URLs, so external tutorials must not be passed through `localPath`. |
| Product updates | Optional. Only create a dated shared update record when a verified update exists; otherwise the tool page legitimately has no latest-updates section. |

`pageFields` in the shared checklist records this mapping for consistency checks; it is editorial metadata, not public product copy.

## Review before publishing

Issue Forms enforce required answers, not factual accuracy. Agent-created issues use Markdown and do not inherit GitHub's browser field validation. For either path, maintainers check the complete draft, source links, correct logo, category evidence and integration/setup accuracy before preparing a tool-page PR. Ask the contributor to resolve essential omissions rather than publishing placeholders. No issue automatically changes or publishes the directory.

A commercial hosted-only tool can be complete without a repository, CLI, MCP or Skills: those sections explain availability and supply the actual web/API entry points. A framework with no exact Stack block uses the explicit no-match choice and an evidenced layer. Preview and development features can be included with their state and access restrictions clearly stated. News is never required for accepting an otherwise complete tool entry.

Run the submission tests against the final designer export, alongside the existing discovery and project-detail checks. Browser verification should include the submission anchor, both form links, prompt copying and download parity, denied-clipboard fallback, and desktop/mobile layouts in both languages.

GitHub references: [Issue Form syntax](https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/syntax-for-issue-forms) and [issue URLs and CLI submission](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/creating-an-issue).
