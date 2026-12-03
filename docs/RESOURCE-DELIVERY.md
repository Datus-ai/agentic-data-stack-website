# Event resource delivery

The current implementation uses native Buttondown subscribe-form POSTs. Personal details are sent as subscriber metadata, with a per-event tag and resource URL. The owner configures resource email delivery in Buttondown; no independent submission database or email backend is required by the current product decision.

The combined Hangzhou slides are hosted at public/downloads/hangzhou-2026-slides.pdf. A public fallback download is shown in a collapsed “Still haven’t received the resource email?” panel. It is not protected or expiring. The owner explicitly authorized hosting the PDF in the repository and exposing this fallback.

Submission navigates to Buttondown in the current tab so validation and CAPTCHA can complete. Newsletter-level redirect settings can then return to the website’s /newsletter/submitted and /newsletter/confirmed pages. Those account settings are not changed by this code. There is no fetch interception, synthetic success redirect, resend simulation or invented email-delivery status. The existing /request/* paths remain informational help pages, not proof of submission, email delivery or subscription confirmation.

See RESOURCE-BACKEND-HANDOFF.md for field keys, account setup, test cases and publication requirements. The PDF URL in emails will work only after the branch is deployed to the official site. No Buttondown settings or actual mail delivery have been changed or tested by submitting a real email in this work.
