# Tool comparisons

`/compare-tools` and `/zh/compare-tools` let readers compare two or three existing tools. The tools directory links to the page. Shareable selections use `?tools=cube,dosi,dbt-semantic-layer`; switching language retains the same tools. Page metadata and sitemap use only the clean, localized page URL.

`components/discovery/ToolComparison.tsx` reads the same canonical catalog, localized features, category memberships, integration notes and review dates as the tool profiles. There is no second product database. The prototype renders a hidden source catalog. The designer export packs it as safely escaped JSON so the full set of profile headings and text is not duplicated in indexable markup. `public/tool-comparison.js` parses only selected source fragments and copies fields into a table using DOM nodes. Unknown identifiers, duplicates and entries after the first three are ignored. User input is never inserted as HTML. Copying shares only the selected known tool IDs, without other query parameters or a fragment. Clipboard failure exposes a manual-copy field. No subscription is submitted when selecting or sharing tools.

The comparison preserves documented integration limits and Ontology maturity badges. Missing verified details are described as missing directory information, not unsupported capabilities. It does not add product rankings, benchmarks, prices or product-wide licensing claims. The table links to the complete profile and official sources so readers can verify deployment/version limits.

The Next.js prototype includes the script directly. The designer export strips source scripts, copies the asset and injects one versioned script on comparison pages only. Its form normalization must exclude `.comparison-controls`, just as it excludes discovery filters; tool selectors must never become a Buttondown embed. The actual newsletter form retains its existing explicit consent and language fields. If JavaScript is unavailable, a message links to the usable tool directory.

Check the final designer build with:

```sh
npm run build
node --test scripts/tests/tool-comparison.test.cjs scripts/tests/discovery.test.cjs scripts/tests/project-details.test.cjs
```

Browser checks should cover selection, duplicate handling, shared-URL restoration, reset, language switching, copy success/failure, keyboard navigation, mobile table scrolling and the existing directory filters. No email needs to be sent for these checks. The feature is a reusable shortlisting and sharing tool; traffic and subscriber growth must be measured after release.
