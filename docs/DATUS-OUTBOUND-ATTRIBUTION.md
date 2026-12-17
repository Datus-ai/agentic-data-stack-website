# Datus outbound attribution

The final static export adds fixed UTM labels to real anchor destinations on `datus.ai` and `www.datus.ai`. Docs, DOSI docs, GitHub, PyPI, images, canonical/hreflang metadata, scripts, code examples and internal links are left unchanged. Explicitly authored UTM campaigns are preserved.

- `utm_source=agentic_data_stack`
- `utm_medium=referral`
- `utm_campaign=tool_directory` for resources, tool directories and comparisons; `biweekly_digest` for declared digest articles and newsletter pages; `technical_article` for other blog articles; `community` elsewhere.
- `utm_content` identifies the public source page and language, e.g. `zh_resources_data-agents_datusai`. It contains no visitor, email, recipient, referrer or arbitrary input.

Existing destination query parameters and fragments survive. Running the transform twice is a no-op. Adding tags does not send an event or require a cookie. Datus's own analytics must receive a real click and process the session before these labels can be reported. A label identifies the link, not a verified person or endorsement.

The transform runs after all designer and comparison rendering during the normal production build. It changes source-owned generation logic; no generated export is edited by hand. Newsletter email drafts use the separate documented `via=biweekly-newsletter` flow for links back to this website. Sent emails are not modified.
