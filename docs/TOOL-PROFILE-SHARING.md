# Tool profiles as community references

The directory now gives each of its 70 canonical tool profiles a bilingual sharing panel and a product-specific social preview. This is a referral experiment: readers and project teams can share an existing, sourced profile rather than being sent an automated promotional message.

The December 7 production check found Cube's Twitter title, description and image inherited the homepage's community copy. The shared metadata helper fixes that inheritance on all 140 localized tool profiles while preserving their search titles, canonical URLs, descriptions and existing page content. Each preview uses the existing project logo, owning category and description. Secondary capability memberships retain one profile identity.

## Reader actions

- Copy the current language's profile link.
- Open LinkedIn's share dialog; the reader chooses whether to publish.
- Copy a Markdown reference for a README or document, with the tool's public description and a link to the profile.
- Follow the link to the existing biweekly digest signup page. This remains a stack-wide newsletter, not a new per-tool watch service.

A failed clipboard operation expands/selects the text for manual copying. Nothing is posted, emailed or subscribed automatically. No badge or certification claim is added, and directory inclusion does not depend on sharing a link.

## Assets and maintenance

```sh
npm run generate:tool-share-cards
node scripts/generate-tool-share-cards.cjs --check
```

The generator renders 1200×630 PNGs from the catalog's descriptions, category names, local project logos and original site branding. Text wraps to at most three lines; the full description remains in page metadata and the profile. Source and asset hashes live in `content/tool-share-images.json`. The normal build checks freshness so new tools or changed logos/descriptions cannot silently inherit an unrelated preview. Re-render when changing the generator, catalog copy or logos, inspect representative English/Chinese images, and commit the PNGs and manifest together.

Local rendering uses system fonts for CJK glyphs. PNGs are committed, so deployment does not need those fonts. Metadata and preview assets are shared between the Next prototype and final designer export.

## Measurement

Share links use the public constant `via=tool-profile-share`. Only an actual tool profile with the matching canonical path can produce `distribution_landing` with `distribution_channel=reader_share`, `content_campaign=tool_profiles` and the canonical tool path as `item_id`. Unknown, repeated or mismatched codes are ignored. These are tagged arrivals, not proof of a particular referrer or endorsement; links can be forwarded.

Successful link/reference copies and LinkedIn dialog clicks emit `share` with `content_type=tool_profile`, an allowlisted method and the canonical tool path. Manual-copy fallback does not report successful copying. Neither event reads newsletter fields, user text, email addresses or arbitrary query parameters. Local previews still produce no Analytics traffic.

After the owner merges this PR, check actual GA4 ingestion and register event-scoped dimensions as needed. Compare tagged arrivals with `newsletter_signup_submit` in a same-session funnel. Buttondown's confirmed records with explicit newsletter consent remain the authority for subscription growth; copy clicks and form attempts are not subscribers.

## Production follow-up

This experiment is ready for owner review, not evidence of achieved growth. After deployment, compare production-only tagged arrivals, engaged visits and confirmed opt-ins. Do not sum per-page or per-channel user counts into a sitewide unique-visitor total. Aggregate Analytics page views are not monthly UV, and unactivated subscribers or resource-only recipients without newsletter consent are not confirmed newsletter subscribers.

Prioritize actual tagged production arrivals, engaged visits and confirmed opt-ins over copy-button counts. If share intent rises without arrivals, prepare targeted distribution drafts for review; if arrivals rise without confirmed subscriptions, inspect the signup and email-confirmation funnel. External distribution remains separately authorized, and the previously held LinkedIn draft stays unpublished.
