# Event resources: release configuration

The resource page is /resources/events/hangzhou/2026 (Chinese: /zh/resources/events/hangzhou/2026). A single complete 130-page PDF is delivered for this event. No per-talk downloads.

## Current local behavior

The frontend is preview-only. The form uses a non-submitting button with native required-field validation. A valid form navigates to /request/success without sending or persisting field values, including in URL parameters. The result pages include success, error, existing request and expired link states in both languages. Each is noindex and visibly marked as a demonstration. Resend controls show preview feedback only. No PDF or download link is exposed. The Next client and exported designer JavaScript both implement this behavior. Existing general newsletter forms continue working normally.

Changing enabled in content/resource-delivery.json does not connect a backend. An engineer must replace the preview handlers and wire the result states to actual service responses. Never show the success page until delivery is actually accepted.

Full name, email, phone and company are required. Job title is optional (the screenshot did not establish its required status). Newsletter consent is required and unchecked. Field names follow Buttondown's documented metadata__key format. Source resource, consent version and event tag are included. This is not an independent consent audit log or an authorization system.

## Buttondown findings (official docs checked 2026-12-01)

- Native HTML POST accepts custom metadata fields; configure required inputs in Buttondown too, rather than relying solely on browser validation. https://docs.buttondown.com/building-your-subscriber-base
- Metadata is available on Basic. https://docs.buttondown.com/subscriber-metadata
- Separate Forms campaign pages and custom styling are Standard features. https://docs.buttondown.com/forms
- Welcome email runs after confirmation and is available on Standard. https://docs.buttondown.com/transactional-emails-welcome
- For attachments, Buttondown recommends externally hosted file links. https://docs.buttondown.com/sending-via-email

## Before enabling

1. Confirm account plan and configure full_name, phone, company (required), job_title (optional), newsletter_consent and source metadata. Keep ordinary hero/footer email-only subscriptions usable; campaign-specific required settings need a separate form if global required fields interfere.
2. Choose delivery: campaign-specific automated email after confirmed subscription, or a download backend. A single generic welcome email is insufficient for returning subscribers and multiple events. Verify existing-subscriber requests, pending subscriptions, unsubscribed readers and duplicate requests before enabling.
3. Store the PDF outside public/ and out/. A link emailed from Buttondown can be forwarded; restricted or expiring access requires an external storage/access service. A redirect or hidden URL alone is not access control.
4. Configure the delivery automation and actual hosted link in Buttondown. Do not turn on the site form until the delivery works. No account settings or emails have been changed by this implementation.
5. Connect the actual backend, remove the preview-only behavior, rebuild, test a real opt-in with an owner-authorized test address, and verify metadata, consent, CAPTCHA/error handling and actual email delivery. Native POST navigates to Buttondown; never replace it with opaque fetch success guessing.

The PDF's printed schedule ends networking at 17:00; site end time remains 17:30 per the owner's earlier explicit instruction, pending correction.
