# Privacy & Rights page

Canonical public page: `/privacy`. A single Privacy & Rights link appears across the frontend and in the account/Studio workspace. Legacy privacy, policy, terms, copyright and refund paths redirect to the relevant section. The page combines the privacy notice, creator/content rights, copyright concerns and order guidance rather than presenting several inconsistent notices.

## Sources reviewed

- Archived Divine Creative Group `policy.html`, Drive record `17WKkgRbQjSAVfuupaoR4BrNDU6dAyecY` (archive modified May 27, 2026; its text says last edited January 1, 2019).
- Archived `terms.html`, Drive record `1DFkKxoPtA7PZxiay2bD4X1lMeVfBPzwY`, same website archive.
- Current frontend native-session boundary, protected media, account/profile workflows, catalog and exports, Square store, YouTube embeds, browser storage and published Sanity content.

The archived privacy contact `privacy@divinecreativegroup.com` is carried forward; mailbox delivery was not tested. No old physical address is republished. The separate divinecreativegroup.com deployment was not changed by this repository update; it can link to the canonical notice.

## Editorial corrections

Removed the old template’s nonexistent/misnamed Missouri privacy law, claims that there were no third-party services, automatic Do Not Track handling, regular malware scanning and a fixed seven-business-day breach notification promise. No claim of legal compliance certification is made. The earlier terms incorrectly described Azure Media Services as the store provider and contained blank business placeholders and an unrestricted reuse clause for submissions; those were not carried forward.

The new notice describes actual service categories and provider roles, preserves creator ownership, distinguishes unlisted from private, explains exports and public-copy limitations, and provides a content-complaint route without claiming registered DMCA-agent status. It does not create a refund deadline, warranty waiver, arbitration clause, automatic rights assignment or a new public-content license. Project/license agreements continue to govern specific engagements.

## Implementation

Single text source: `frontend/src/privacy.mjs`; React page and build-time readable HTML use it. Static `/privacy/index.html` contains the full notice and canonical/social metadata before JavaScript runs. Print CSS supports a concise paper/PDF version. No new tracking or consent banner is installed. Existing session and provider behaviors are unchanged.

Review the notice when enabling advertising, analytics, social authentication, new checkout/fulfillment providers, international services or children’s accounts. Include operationally maintained retention/deletion procedures and a verified privacy mailbox as the business grows. The current catalog save/backup mechanisms are not presented as legal clearance or archival backup guarantees.
