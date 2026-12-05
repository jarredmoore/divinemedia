# Public audio excerpts — December 4, 2026

Approved selections: Planet Derrty and St. Lunatics — Check (39), Get Low 2 Da Flo (68). Derrty Player — Swagg On The Corner, clean (40), What It Dew with Yo Gotti (41). Trife Trizzil — We’ll always rep St. Louis (70).

Only separate, explicitly authorized excerpts are bundled under `/audio-previews/` on the frontend’s existing Netlify hosting. Each is re-encoded as 128 kbps MP3 from 0 to 89.9 seconds with a short fade, stripped of original metadata. Probed file duration is under 90 seconds. Content hashes in filenames prevent stale master/preview confusion. No private original file or original URL is bundled. See AUDIO-PREVIEW-VERIFICATION.json for byte/hash/duration evidence.

Signed-out listening rooms load only these selections; no native private playlist or creator-record fetch occurs. Full media and remaining track lists use existing native permission checks after sign-in. Preview end prompts for sign-in; it does not request the full recording. The St. Lunatics page exposes the same two clips with its archive artwork and existing original video header.

Native record 70 was previously public. At the owner’s direction it is now inactive/private (`i`), so the entire recording cannot remain anonymously available beside its preview. The guarded update changed only its status; source audio/type/ownership/credits and playlist membership were preserved. Backup in AVideo: `/var/www/tmp/preview-70-before-20261204.json`. Other source records were already private and unchanged. Public clips may be replayed; this is a 90-second excerpt, not a per-person/day quota.

Validation: 61 unit tests and Vite build; mobile/desktop browser tests cover actual excerpt playback/duration, end prompt, no anonymous private requests, St. Lunatics samples, and authenticated full-audio playback using an API fixture. Native anonymous API denial and native owner-playlist projection are verified separately before publication. Browser script: frontend/tests/browser/public-audio-previews.cjs.

Live native verification before publishing: anonymous full-record API 70 returns 404; private playlist 377 returns 401; direct full MP3 URL returns 404 with private/no-store headers. Native owner projection still returns `[70,74,75,76]` as four Listen items, playlist private.

## Full first-track revision

Owner superseded the verse-preview request: Check and We’ll always rep St. Louis are now approved as complete guest tracks, not clipped excerpts. Separately encoded public copies are bundled on Netlify with content-hashed `-full-` filenames; only these two entire recordings are deliberately public. Get Low 2 Da Flo remains a 90-second second selection on Planet Derrty and St. Lunatics. Private native source records, other full tracks, playlists and permissions are unchanged. No verse markers or performer boundaries were guessed. The full Check source is 268 seconds; the full St. Louis upload is approximately 227 seconds. Byte/hash/duration evidence: PUBLIC-FULL-TRACKS.json.

December 5 credit correction: the St. Louis track’s display and native artist metadata now read “Potzee Spifwell (Quor), Blue Ghost (Taylor Made), Murphy Lee (St. Lunatics).” Track title, audio, visibility and order are unchanged.
