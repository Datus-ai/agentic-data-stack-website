# 2026 annual review — first editorial draft

**Pending / do not merge or send.** Prepared on Friday, December 18, 2026, for Joanna to review ahead of the planned December 21 edition. No Sunday preparation or owner action is scheduled.

## Read the drafts

- Website article: [English](web.en.md) · [完整中文](web.zh.md)
- Prepared Buttondown body: [English](email.en.md) · [完整中文](email.zh.md)
- Untagged email inputs: [English](email-source.en.md) · [中文](email-source.zh.md)
- [Source and availability ledger](sources.json) · [Source figure manifest](images.json) · [HTTP link check](link-check.json) · [Proposed SEO/email metadata](metadata.json)

The article covers 20 selected milestones across eight technical categories, with 12 entries rooted in January–October and eight in November–December. Google’s entry also follows the April announcement into an October preview. This is a selected annual review, not a claim to have checked every release of every listed tool. The source cutoff is **December 18, 2026 (Asia/Shanghai)**; nothing in December 19–31 is assumed.

The complete article and the shorter email have matching English/Chinese coverage. Announcement links sit inside body text; project headings stay unlinked. Datus 0.4.7 and DOSI 0.2.3 remain December 10–11 catch-up candidates, not newly released December 18 items. The package ledger separately identifies Python 0.2.4 on December 14 and the development revision Ossie 0.3.0.dev0.

## Figures

Four explanatory source figures are placed in both website drafts: Google Knowledge Studio, Databricks Genie Ontology, MotherDuck Flights and the LangSmith development lifecycle. Source captions and alternative text are supplied in both languages. Three use original source URLs, and Databricks reuses an unchanged repository asset. HEAD checks confirm image responses; no new media was downloaded or altered. These are source selections, not a claim to have completed final website visual review.

The email is deliberately text-first at this review stage. Google’s original GIF is about 9.2 MB, and the existing Databricks image is 1,424 px wide; embedding either unchanged would repeat the earlier deliverability issue. No image attachment has been added. Select any mail-sized approved figure separately before the final Buttondown preview.

## Validation and limits

- HTTP HEAD checked 63 distinct article/page/figure URLs: 61 returned 200 without redirects. Both Snowflake article URLs reject direct HEAD requests with 403, but their full first-party content was readable through the research browser on December 18. A HEAD rejection is not labeled a broken page.
- Both email bodies were prepared with the repository’s offline `prepare-newsletter-links.mjs` transformer. Each has six tagged website text links; official external sources remain unchanged, and no images or sent email were changed.
- Publication code, indexed routes, shared UI, fonts and live forms are unchanged. These Markdown files are outside the published content loaders; no production build or visual sign-off is claimed.
- The annual article does not yet have a live canonical URL. After its publication plan is approved, add its final English/Chinese article links to the email and re-run the transformer. Do not put a nonexistent article link in the current email draft.

## Before sending

1. Joanna reviews the selection, balance and lead; decide whether the short email should retain all 20 one-line items or focus on fewer.
2. Approve the website article, final slug/metadata and figure treatment, then implement it through the shared blog template and validate exported EN/ZH desktop/mobile pages and CJK coverage.
3. Confirm the explicit-consent audience and language routing in Buttondown, subjects/preheaders, sender, footer and actual December 21 send time. No send time is configured by this work.
4. Recheck availability claims and the cutoff if new evidence is added. In particular Snowflake’s current source says public preview is forthcoming, and beta/preview labels refer to the dated announcements, not universal present-day GA.
5. Add the live article return link, verify the final Markdown and Buttondown test rendering, and obtain publication/send approval.

PR #86 stays draft and pending. No merge, website publication, Buttondown draft creation, scheduled email, test email or external message is performed by this preparation.
