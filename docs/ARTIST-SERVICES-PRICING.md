# Divine Media artist services and EPK offering

Research date: December 7, 2026. **Draft commercial proposal, not activated pricing, published checkout offers or enforced account tiers.** Existing access is unchanged.

## Positioning

An artist Digital Portal connecting public presentation, private catalogs, mixed media, contributor credits, rights-readiness review, EPKs and submission preparation. Offer self-service tools plus optional Divine Creative Group design and catalog support. Keep baseline account security and media authorization available at every tier.

## Proposed launch packages (USD)

| Package | Proposed price | Intended offering | Proposed media budget |
| --- | --- | --- | --- |
| Free / Discover | $0 | One artist profile, one basic EPK, ten catalog work records, up to three featured external media links and ten display images; credits and private metadata | 250 MB display uploads, 1 GB delivery/month; no included video transcoding |
| Creator | $19/month | One artist; branded page and expanded EPK, catalog intake/readiness, native audio/video/image collections, selected-work submission ZIP and approved media downloads | 5 GB storage, 25 GB delivery/month; capped encoding allowance to be measured before launch |
| Studio / Label | $79/month | Up to five managed artist presentations/EPKs, shared catalog administration and reusable brand templates; delegation only after native identity/permission workflow is completed | 25 GB pooled storage, 100 GB delivery/month; capped encoding allowance to be measured before launch |
| Managed setup | From $250, one-time | Artist identity/biography setup, first ten works inventoried, one customized EPK and one submission package, with a defined revision allowance | Scope and media preparation quoted before work |
| Campaign / creative production | Custom quote | Artwork, photography, video, artist one-pagers, catalog cleanup, release campaigns and ongoing management | Project-specific |

These are proposed ceilings for cost modeling, not current quotas. Meter storage, egress and encoding separately; avoid unlimited promises. External embeds do not consume the same storage/transcoding resources as hosted files, but still require provider terms and content permissions. No automatic overage charges, new payment links or public pricing promises are introduced by this document. Existing creator samples/accounts should not be retroactively restricted without a reviewed migration plan.

## Existing implementation versus planned products

**Implemented:** Studio catalog intake; private per-account catalog records; readiness checks; native media attachment/edit-permission checks; downloadable EPK HTML with browser print-to-PDF; selected-work ZIP containing EPK/CSV/JSON/instructions; profile editing; native playlists/media visibility; curated artist/channel presentations and share metadata; existing Square store integration.

**Not yet productized or verified end to end:** self-service hosted EPK publishing; plan enrollment and recurring billing; per-plan quotas/usage meter; custom-domain onboarding; multi-user delegated management; recipient/expiring review links; a native PDF renderer; audience analytics; original-media delivery ZIPs; restore/import of catalog backups; pay-to-unlock fulfillment. An installed plugin or payment link is not proof these workflows are ready.

**Completed EPK enhancement (December 7):** original Artist/Band, DJ/Performer, Film/Education and Photography/Visual Art views now render the existing catalog. View selection persists and is reused in EPK/submission exports. Preserve the distinction between exported copies, future hosted EPK pages and existing permission-gated media. See [catalog workflow](STUDIO-CATALOG-READINESS.md).

## EPK Builder comparison

Source: https://epkbuilder.com/pricing , read December 7, 2026.

- Basic: free, one hosted EPK, one featured song, up to ten photos and five sections, social links/contact form and mobile design.
- Professional: $6.50 monthly or $65 yearly (about $5.42/month billed annually). Advertises up to fifteen songs, ten videos, one hundred photos, themes, events, analytics, password protection and a custom domain purchased separately.
- Manager: volume pricing; five EPKs total $29.25/month or $292.50/year. Two-to-five EPKs are $5.85 each monthly; larger rosters have additional volume discounts. Fifty-one-plus uses custom pricing.
- The page says it does not provide a done-for-you build service. Divine’s hands-on creative direction/catalog preparation is a distinct offering; the platform’s broader hosting costs must support its higher proposed subscription rate.

EPK Builder is a research reference, not a new integration or a template-license source. Do not copy its designs or promise its features as currently available on Divine Media.

## Template sourcing and distribution

Interpret “license-free” as **no recurring licensing fee with permission to customize and deliver commercially**, not public domain or absence of conditions.

- **Start Bootstrap Creative:** https://github.com/StartBootstrap/startbootstrap-creative . MIT code. Good reference for an artist/band press kit. Preserve its copyright/permission notice in copies or substantial portions.
- **Start Bootstrap Grayscale:** https://github.com/StartBootstrap/startbootstrap-grayscale . MIT code. Good reference for a cinematic release, film or album campaign. Same notice obligation.
- **Tabler:** https://github.com/tabler/tabler/blob/dev/LICENSE . MIT; useful for portal/admin patterns, not a reason to replace the existing Studio or add a framework dependency.
- **HTML5 UP:** https://html5up.net/license . CC BY 3.0 requires design attribution; therefore not the first choice for an attribution-free client-facing design. Do not remove credit under that free license.

A local starter ZIP was prepared with the Creative/Grayscale HTML, CSS, JavaScript, their licenses and pinned commit references. It excludes demo photos and other media. Treat it as editable code reference material: remote fonts, icons, scripts and residual demo paths must be reviewed/replaced before client delivery. Template code licensing does not license an artist’s photography, logos, recordings or stock imagery. Do not claim authorship of the upstream designs. Newly created Divine layouts can use original artwork and styling while retaining notices for any upstream code actually reused.

## Next implementation order

1. Approve the price points, media budgets and managed-service scope; validate them against actual Azure/Netlify costs.
2. Completed: original Divine EPK layout variants in the existing renderer, without new runtime dependencies. Test with the next approved creator catalogs.
3. Build permission-aware hosted EPK routes, then usage metering and free-plan enrollment.
4. Test recurring billing, cancellation, quota behavior and purchase fulfillment before selling paid plans.
5. Add delegated artist management, domains and analytics as separate verified capabilities.

## Storydoc reference: interactive EPK structure

Source: https://www.storydoc.com/blog/electronic-press-kit-examples , read December 7, 2026. The article is by Dominika Krukowska and shows an updated date of November 6, 2026. Treat its layouts as inspiration; its article and template gallery do not establish permission to redistribute Storydoc templates as Divine products.

Useful direction for our own EPKs: a concise story-led introduction, selected playable work, press imagery/coverage, live-performance evidence, technical materials and a clear next action. It also illustrates social statistics and audience-engagement reporting. These are product ideas, not verified Divine features or proof of a template license.

### Original Divine layout families

| Layout | Best fit | Content priorities |
| --- | --- | --- |
| Artist / Band | Samimah, Murphy Lee, Kyjuan, St. Lunatics | Hero identity, short biography, selected recordings/videos, release history, press and booking/licensing contact |
| DJ / Performer | Trife Trizzil and other DJs | Mixes, live-performance clips, verified past appearances, stage plot/technical rider and booking action |
| Film / Education | Start the Peace, documentaries and educational creators | Trailer, synopsis, creator/team credits, project stage, stills, supporting coverage and partnership/screener request |
| Photography / Visual Artist | Lawrence Bryant and visual creators | Selected collection, credited display images, background story, publication history and licensing/inquiry action |

All layouts use the same catalog/profile records and existing media permissions. Layout variation must not create a second uploader, independent ownership database or duplicate catalog.

### Additional fields to bring forward

- Approved short biography and optional longer biography; professional roles and project affiliations.
- Selected public samples and authorized review media, explicit thumbnail/display-image versus original/master distinction, approved downloadable press assets and rights notes.
- Press references with publisher, author/date and original URL; distinguish external coverage from creator-provided claims.
- Technical rider and stage plot as separately permissioned native documents; performance history with dates/venues and sources. Availability/calendar integrations remain planned.
- Optional verified audience metrics with platform/source/as-of date. Do not manufacture follower totals, mix external statistics with Divine reactions or promise a general YouTube share-count API.
- One primary purpose per EPK: booking, licensing, collaboration, partnership or screener review. Contact forms and booking/calendar integrations require separate implementation rather than decorative buttons.

### Current gaps and rollout

The present export supports biography, a public display-image URL, selected works/credits, contact text and permission-preserving review links. Original template selection is implemented. Next EPK work: structured social/press fields and rider attachments, followed by permission-aware hosted EPKs with inline playback. Public native creator social links are now editable; that does not establish structured EPK press/rider fields. Calendar, inquiry workflows and privacy-reviewed analytics follow after those foundations. Analytics and third-party tracking are not activated by this research.

Keep a free, useful basic EPK. Premium value should come from expanded catalogs/media budgets, richer customization and management—not from weakening baseline privacy or withholding accurate creator credits. Hands-on Divine Creative Group setup remains a separate professional service. Storydoc research does not change the proposed price points or activate billing.

### Downloadable starter archive

Direct download: https://divinemedia.us/downloads/divine-media-epk-template-starters.zip . Contains the two code reference packs, their MIT notices, pinned upstream commits and a README explaining dependencies/demo assets. Demo photographs are excluded. This download is not a deployment of those templates into the product.

## Direction adopted: original catalog views

The Bootstrap starter direction is superseded for product development. Original Artist, DJ, Film/Education and Photography EPK views now use the existing catalog and export renderer; the stored view is presentation only. The earlier starter ZIP remains an archived research download and is not integrated into Divine Media. Hosted EPK URLs, calendars, analytics and paid-plan activation remain separate work.

Current implementation/setup boundary and next queue: [December 7–13 recap](DEVELOPMENT-WEEK-2026-12-07.md). This update does not revise the proposed prices or activate plans.
