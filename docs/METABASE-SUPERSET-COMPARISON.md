# Metabase and Apache Superset selection guide

The existing curated pair `/compare-tools/apache-superset-vs-metabase` and its Chinese counterpart now include an editorial guide above the directory reference table. No comparison route or allowlist entry is added.

The guide covers eight decision dimensions, an original two-lane tenant-scoped sales scenario, four deployment/adoption tradeoffs, six acceptance checks and ten FAQs in both languages. Twenty first-party sources support the factual product claims. Choices and migration checklists are editorial recommendations, not vendor benchmarks or executed product tests.

The Apache Superset side is checked against the 6.1.0 release, versioned MCP/security/configuration documentation and tagged embedded SDK. MCP authentication, role checks, SQL Lab RLS and embedded guest-token authorization are separate boundaries. Metabase references use its current documentation: native OAuth MCP, versioned Agent API, group-scoped API keys, plan-dependent row/column security and guest versus SSO embedding are distinguished. Paid controls are not attributed to every open-source edition.

The source review date is 2026-12-11. The public research note records the December 9 keyword metrics reused for this work and the December 11 US/English desktop search sample. Private Search Console/GA4/subscriber data is excluded. Search volume is estimated demand, not traffic or a conversion forecast; reverse-order variants are not summed. The comparison remains readable without JavaScript and retains its dropdowns, original eight directory rows, language links and existing newsletter form.

Validation: run a fresh production export followed by the designer integration and link audit, then `scripts/tests/comparison-guides.test.py`, `scripts/tests/comparison-pages.test.py` and the tool-comparison checks. Browser review should cover both languages at desktop and mobile widths, identity/SQL row alignment, FAQ expansion, on-page links, the dropdowns and JavaScript-disabled reading. No vendor account, database or newsletter submission is needed.
