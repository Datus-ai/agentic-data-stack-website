# Newsletter return links

Use `?via=biweekly-newsletter` on website text links in future biweekly email drafts. The label is public and identical for every recipient. It contains no address, subscriber ID, issue token or tracking identifier.

On a matching published, canonical, top-level production page, the website supplies these fixed GA4 campaign fields before its single pageview:

- Source: `agentic_data_stack`
- Medium: `email`
- Campaign: `biweekly_digest`

The page location still excludes all query strings and fragments. No arbitrary UTM input is forwarded. Untagged links retain their existing behavior. Unknown or repeated `via` values, assets, confirmation pages, preview hosts and embedded frames do not set this campaign. A subsequent internal navigation does not reapply campaign fields or add query parameters to navigation links.

The existing `distribution_landing` event uses `distribution_channel=newsletter` and `content_campaign=biweekly_digest`. The recognized label can accompany a native form submission as Buttondown `website_source=newsletter` and `website_campaign=biweekly_digest` for up to 30 minutes in the same tab, independently of GA4. Language and explicit consent remain unchanged. Resource-only requests do not acquire newsletter consent.

## Prepare a draft

Run the local, offline Markdown transformer before creating a future Buttondown draft:

```sh
node scripts/prepare-newsletter-links.mjs --input /tmp/newsletter-draft.md --output /tmp/newsletter-draft-tagged.md
```

Review the resulting file before using it as the draft body. The tool does not call Buttondown, send mail, fetch pages or overwrite either the input or an existing output. It parses Markdown links and reference definitions, keeps their labels/titles, and leaves images, external URLs and code examples unchanged. Inline HTML anchors need conversion to Markdown first. A reference shared by a text link and image needs separate definitions.

Only known public website page families are tagged. Assets and confirmation endpoints are left alone. Existing public time/status/region filters on the semantic example are retained; unsupported or repeated query parameters fail rather than being copied into a new draft. The same command can be run again on its output into another new file without duplicating tags. The underlying `newsletterLink()` export is also available to future draft-generation scripts.

Examples:

- English guide: `https://agenticdatastack.org/resources/semantic-layer/cube?via=biweekly-newsletter`
- Chinese guide: `https://agenticdatastack.org/zh/resources/semantic-layer/cube?via=biweekly-newsletter`
- Full digest: append the same code to its published `/blog/…` or `/zh/blog/…` URL.

Do not rewrite already-sent emails or resend an issue to add tags. Do not add this label to internal website navigation. For email header/footer text links that live in Buttondown's global templates, manually use the same tagged website URL after this change is deployed; images must keep their original asset URLs.

## Read results

After deployment, use one designated click to verify actual ingestion in GA4, then read source/medium or campaign through OpenSEO. Expect a processing delay. Local queue assertions prove the configured payload, not ingestion or Google's attribution outcome. No real Analytics event or Buttondown POST is needed during local validation.

These are link labels, not verified identities: forwarded newsletters can generate the same source. The campaign groups all biweekly editions; it does not distinguish individual issues or recipients. Repeated clicks are not distinct users. Buttondown's last-submission metadata can be overwritten and is not immutable acquisition history. Count subscriber growth using newly confirmed subscribers with explicit newsletter consent, not form attempts or existing readers submitting again.

GA4's separate `newsletter_signup_submit` key-event registration is still needed for the intent funnel; this code does not change account settings or historical data. The source/medium/campaign dimensions above are standard GA4 dimensions and do not require new custom dimensions.

Reference: [Google's GA4 campaign configuration fields](https://developers.google.com/analytics/devguides/collection/ga4/reference/config#campaign_source).

## Owner setup: the subscription key event

1. In GA4, choose the **AgenticDataStack** property. Confirm its web stream uses the published measurement ID `G-ZC8VS99QS0` before changing settings.
2. Open **Admin → Data display → Events**. If `newsletter_signup_submit` already appears, mark that event as a key event.
3. If it does not appear yet, use **+ Create event**. Enter `newsletter_signup_submit`, enable **Mark as key event**, select **Create with code**, and create it. The website already emits this event; this registers it in GA4 and does not require adding another website tracker or event.
4. Keep the counting method at **Once per event**, with no monetary value assigned. Read it as subscription applications, including possible repeats, rather than distinct or confirmed subscribers.
5. Re-read measurement health through OpenSEO to confirm the exact event name is listed. Check actual collection after a legitimate submission; configuration visibility alone does not prove collection. Marking a key event does not backfill historical key-event counts.

Do not create a `page_view` rule based on a confirmation URL for this purpose. Confirmation pages can also serve resource requests, repeat visits or reloads. The existing website submission event uses explicit newsletter intent and native validation; effective subscriber growth is still verified separately in Buttondown.

If entry-point comparisons are needed, register `form_location` and `site_language` as event-scoped custom dimensions. The fixed newsletter source/medium/campaign fields above do not depend on these custom definitions.

Reference: [Google's instructions for existing events and the Create with code option](https://support.google.com/analytics/answer/12844695?hl=en).
