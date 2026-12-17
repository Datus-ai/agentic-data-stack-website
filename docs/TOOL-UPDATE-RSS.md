# Tool update RSS

Each canonical project has stable English and Chinese feed URLs at /feeds/tools/<slug>.xml and /zh/feeds/tools/<slug>.xml. The existing Latest updates section exposes the feed link only when the project has eligible published updates. These profiles also expose localized RSS autodiscovery metadata.

Feeds reuse the exact project associations, draft/future exclusions, primary-digest references and Chinese-edition checks from getProjectUpdates. They include up to 50 recent selected records, not every vendor release or the parent vendor’s unrelated capabilities. No separate update database or publishing task is introduced.

An item uses its localized summary and stable digest-update anchor as its link and GUID. It includes the primary source and a link to the existing stack-wide email digest. Source publication dates are retained; an unknown announcement date has no RSS pubDate and is explicitly described using its digest inclusion date. Existing articles and global feeds retain their URLs. Empty feeds are valid but are not advertised on profiles until a published update exists.

RSS is an alternative way to return to the website, not a Buttondown subscription or per-tool email automation. Following a feed sends no email and grants no newsletter consent. No feed has been submitted to an external directory or publishing service. Feed polling is not website UV: XML contains no analytics loader, and only a reader opening an article enters the usual website measurement. Adoption and subscriber growth remain unmeasured.

Validation includes the existing shared-update selection and RSS suites, source/route boundaries, well-formed exported XML, real local digest-anchor targets, localized profile discovery, responsive tool headers and unchanged newsletter language/consent. The designer build preserves all feed files as XML without wrapping them in an HTML page.
