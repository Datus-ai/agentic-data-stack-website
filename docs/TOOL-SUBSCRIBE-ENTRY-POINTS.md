# Tool-profile newsletter entry points

Tool readers can subscribe from the current page. Desktop profiles display a compact newsletter box in the information sidebar, after the primary links and offering details. Mobile profiles display the same box before the technical content; CSS hides the sidebar copy so only one new placement is visible at a time. Both languages use the existing designer colors and the shared native `SubscribeForm`.

The form still posts directly to the configured Buttondown newsletter, with the existing required email, page-derived `lang` and explicit `newsletter_consent=agreed`. It uses the normal provider validation and confirmation redirects. There is no new subscription backend, inferred success state or mandatory resource opt-in.

`public/analytics.js` records a bounded placement value in the existing `newsletter_signup_submit` attempt and in Buttondown's existing last-submission metadata:

- `tool_sidebar`: desktop information sidebar.
- `tool_intro`: early mobile tool-page box.

The existing `hero`, `article`, `footer` and `page` placements retain their meanings. These labels are derived from known DOM containers, not input values. Analytics does not receive email/name/company information. Buttondown source metadata can be overwritten by a later submission and is not immutable first-acquisition data. Repeated requests are not subscriber growth.

The effective newsletter count continues to mean confirmed, deliverable Buttondown subscribers with explicit newsletter consent. The new browser event is an attempt, not proof of acceptance, email delivery or activation. GA4 key-event and custom-dimension registration are separate account settings described in `docs/analytics.md`; this PR does not modify them.

## Validation

- Production export and designer integration passed; 17,247 internal links checked, zero broken links.
- All 156 currently published bilingual tool-profile exports contain both responsive native forms, with correct locale, consent, validation and provider action. Other listing/newsletter page families are unchanged.
- 35 Node checks cover analytics privacy/placement, attribution, resource opt-in boundaries, tool profiles and sharing. Eight Python checks cover tool/blog forms and resource-delivery exports.
- Real exported forms were checked in English/Chinese at 1440/390 px: one new box visible, native invalid-email validation, correct FormData and matching source/analytics location labels. JavaScript-disabled HTML remains usable.
- Browser verification used an in-memory production-location tracking harness and cancelled the native POST after inspecting it. No Buttondown POST or GA4 request was sent. This does not verify provider writes or live GA4 ingestion; those are post-merge checks using an authorized test address.
- Targeted lint and whitespace checks passed. No private traffic or subscriber records are committed.

## Review after deployment

Check GA4 event ingestion and the optional `form_location` custom dimension. Compare the new entry points against the same period's production audience; do not treat lifetime subscriber totals divided by recent visitors as conversion. Confirm growth through Buttondown's consented, activated subscriber state and keep resource-only requests separate.

## Current designer baseline

The tool box uses the shared surface and paper colors, card radius, typography tokens and 48px controls. These replace the earlier ad hoc 4px radius, white input, 13px text and reduced-height controls. Keep this block aligned with the current website design standards when integrating it with newer page changes.
