# Artist catalog intake, EPK and submission packages

Open `/creator/catalog` while signed in, or choose **Catalog & EPK** inside the Digital Portal. Each native account manages its own private catalog document, with up to 50 artist catalogs, 100 works per artist and 500 works total. Managed artist names are presentation records, not newly provisioned logins or ownership transfers.

## One workflow

1. Create an artist catalog and enter an approved name, headline, biography, inquiries contact and optional public website/press-image display URL.
2. Add works in Original Music, Film & Visual Storytelling, Education & Family Media or Photography & Visual Art. Start with ten works rather than importing an entire archive blindly.
3. Upload through existing Studio/Encoder tools, with native details and thumbnails. Return to Catalog and attach the native record. Uploaded media permissions and ownership remain authoritative. Switching between Studio upload and catalog retains the current catalog draft.
4. Enter contributor roles, master/production owner, composition owners/splits, beat source, agreement/review reference, usage restrictions and registration status. Unknown rights remain Needs review.
5. Optionally record original-file location, backup verification date, WAV/MP3 availability and assigned ISRC/ISWC/UPC identifiers. The catalog does not copy or back up the artist’s Mac, Drive or external drive.
6. Review playback/quality and credits, save, select works and generate an EPK or submission ZIP.

## Readiness

A work requires a title, attached native media record, playback/quality review, contributor credits/review, named master or production owner, permitted master rights, permitted or inapplicable composition and beat rights, and an agreement/review reference. Restricted or unknown rights block submission export. These are creator declarations, not legal clearance certification. Registration is separate from rights clearance. Licensing limits travel in the submission metadata for recipient review.

## Exports

- **EPK HTML:** approved artist identity, biography, contact, optional public press image and selected works/credits with Divine Media page links. Can be printed to PDF through the browser after opening the downloaded HTML. A supplied public image loads from its URL; it is not embedded in the file.
- **Submission ZIP:** EPK.html, tracklist.csv, catalog.json and README.txt. Only selected works with completed readiness checks are included. Original media, contracts, private source paths and internal agreement references are excluded. Recipients still need existing access permissions. Supply approved deliverables separately according to the destination’s requirements.
- **Private catalog backup JSON:** the entire selected artist catalog, including internal notes. Keep this file private. Restore/import is not implemented in this increment.

No new public EPK publishing route or expiring recipient invitation service is introduced. No copyright, PRO, MLC or SoundExchange registrations are submitted. No industry identifiers are invented. No media visibility changes are made by this feature.

## Storage and authorization

`creator-catalog` GET/POST runs through the existing same-origin Netlify gateway, native session and CSRF boundary. The owner is always `User::getId()`; there is no client-selected account ID. Every attached native media ID is checked with `Video::canEdit` at save time. Catalog records supplement rather than duplicate native titles, publishing settings, membership or access controls.

Saved documents reside in the persistent AVideo videos volume under `.divine-private/catalog/<native-user-id>.php`. Files start with an unconditional PHP 404/exit guard, have mode 0600 and live in a mode 0700 directory. Writes use a per-account lock, revision conflict checking and atomic replacement. This directory must be included in server backups; this release verifies persistence location and write permissions, not a restored backup. It must never be exposed through a static file alias. Catalog files are not included in the frontend build or public catalog API.

## Validation

Frontend tests cover readiness boundaries, safe EPK HTML/URLs, omission of private fields, CSV formula escaping and ZIP structure. PHP contracts cover validation, native media edit checks, per-account isolation, file permissions and stale revision rejection. Browser checks cover mobile/desktop intake, persistence, EPK preview, extractable ZIP, navigation draft retention and anonymous login gate.

## Follow-ups

- Persistent browser drafts/recovery after navigating away or closing the workspace; current drafts survive switching Studio tools, but must be saved before leaving.
- Structured contributor identities and agreements rather than free-text references; extend native tags/metadata only where semantics match.
- Account delegation, reviewed artist identity mapping, recipient grants and hosted permission-aware EPKs.
- Original media delivery bundles, archival restore/import and verified backup recovery.

## Original EPK views

Section 3 offers Artist / Band, DJ / Performer, Film / Education and Photography / Visual Art. These are original HTML/CSS views of the same artist catalog, not Bootstrap themes or separate websites. The choice is stored as `profile.view`. Existing catalogs without a view use Artist / Band.

Click a view to preview it with the current artist profile and selected works. Preview is allowed before saving; exports still require a saved catalog. Save to retain the choice across sessions. Downloaded EPK filenames include the view name, and submission metadata records the selected view. The submission ZIP reuses exactly the same renderer and existing readiness checks.

Optional `profile.imageCredit` is exported as a press-image credit; only approved public display-image URLs are used. Photography is now a supported portfolio label without changing native media categories or granting rights. No private media URLs, agreement references or source locations are included in EPKs. Review buttons open the existing authenticated/public Divine Media watch route according to native permissions; these views do not introduce a public EPK hosting route or inline access grants.

All views use system fonts, original styling, black glass surfaces, local icon color, visible keyboard focus, print styles and reduced-motion support. There are no new runtime libraries, stock template code, analytics scripts or billing/plan restrictions. Preview permits user-initiated external links through a sandboxed iframe; scripts/forms remain disabled.
