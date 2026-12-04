# Catalog category guide

The existing `/resources/catalog-service` and `/zh/resources/catalog-service` URLs retain their tool cards and add one localized selection guide. `components/resources/CatalogGuide.tsx` owns the guide, category metadata and short lead; the older generic English overview is not rendered on this category.

The English category conversion in `scripts/designer-theme/build.py` preserves the guide after the tool grid. Shared comparison, checklist and FAQ styles follow the BI guide. `SubscribeForm` preserves native Buttondown submission with the locale-derived `metadata__lang` and explicit Newsletter consent.

Documentation was checked on 2026-12-04. Gravitino references are pinned to 1.3.1; OpenMetadata references use the current 2.1.x destinations. DataHub documentation distinguishes Core self-hosting from Cloud managed service. The guide does not change vendor commands or promise identical features across deployments. Agent workflows and acceptance checks are editorial recommendations, separate from cited product capabilities.

Validation:

```sh
npm run build
node --test scripts/tests/catalog-guide.test.cjs scripts/tests/bi-guide.test.cjs
```

Check the final designer export, not only the Next prototype. Verify desktop and mobile layout, contained table scrolling, all six existing tool links, canonical links and both subscription-language values. Do not submit a real email during layout verification.
