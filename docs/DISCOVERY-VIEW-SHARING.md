# Sharing filtered discovery views

The English and Chinese tools, Insights and Resources hubs offer a compact “Copy filtered link” action beside the result count. A colleague can open the link with the same selected category, layer, block, product/content type, topic and keyword. This reuses the existing URL-based filtering; it creates no new article, index route or per-filter search landing page.

The share action builds a new production URL from the actual form controls, accepting select values only from their rendered options. It excludes unrelated URL parameters and fragments. Search text is included only on the reader's explicit copy action, is URL-encoded, and is limited to 160 characters with control characters refused. Readers should avoid sharing private information as search text.

The control appears only when JavaScript initializes. Clipboard success is reported only after the clipboard promise resolves. Failure exposes a labeled, read-only field for manual copying. Editing or resetting the form clears prior status and manual links; an older asynchronous clipboard result cannot overwrite the current form's status.

The script reads no subscriber fields, adds no analytics events or source labels, and uses no local storage or network requests. Copying does not post, send email or subscribe a reader. Existing production analytics exclusions, explicit newsletter consent and language fields remain intact.

Validation covers serialization boundaries, production export integration, combined filter restoration, clipboard success/failure, edits and reset, no-JavaScript behavior, responsive layout and actual Chinese font rendering. Growth is a hypothesis: monitor resulting referral visits and confirmed newsletter opt-ins after owner review and deployment. Copy actions are not visitors or subscribers.
