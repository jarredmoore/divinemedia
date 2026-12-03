# Channel artwork refresh — December 3, 2026

Frontend review on PR #62; no production frontend merge.

- Trife Trizzil: removed Champ background and bundled asset. Native cover JPEGs for private records 74–76 were also replaced with the new DJ scene; originals are backed up in `/var/www/tmp/trife-cover-refresh-20261203` on the AVideo container, with audio files/status unchanged. New original lightweight SVG vinyl/turntable scene, preserving native playlist 377 and its permissions.
- Planet Derrty / Derrty Player: removed white-backed standalone Derrty Ent marks; existing cosmic artwork is used instead. Purple D inside the record is unchanged. Source Drive files are retained.
- Derrty DJs: new `/channel/derrty-djs` presentation with the complete original roster poster from `Derrty Djs/derrt dj's back.jpg` (Drive `15pDIf2HLyHRmgzkcJOb4w3-KsUPHkcF3`). Links to Trife’s existing DJ playlist. No audio was present in this folder; no duplicate playlist, fabricated tracks or individual DJ accounts were created from names on the poster.
- St. Lunatics: display exports from `psds/lunatic_2016.psd` (`15Efzd5Lr0G0qpbMWzZJY8vYnPPP95LzS`) and `psds/lunatic collage.psd` (`1oZiU38J2-XuDp_FbgQwa5HrbMghYn3lf`). The original media-wall video header is retained. Artwork displayed uncropped in-page, with descriptive captions and no raw-file navigation.
- Samimah Houston: roster artwork exported from `psds/samimah_fb.psd` (`1GkxBh4Qt1j6lxrjXK2FJ7bsn3-J3b_wn`). Treated as archive art, not a current release or new account.
- Creator preview: shared channel artwork references, plus Samimah; adds Derrty DJs as a channel/project candidate. 52 total candidates: 18 creator/client and 34 project/channel candidates. No identity or client registry permissions changed.

PSD masters and duplicate copies remain untouched on Drive. Exports use their existing merged composite, without regenerating text or logos. Other ambiguous PSD names were left unassigned.

Validation: 60 unit tests, Vite production build, six routes at 1440/390/320 px; no horizontal overflow, missing images, old Champ/standalone Derrty logo references, or browser page errors. Existing private audio access stays native AVideo.

## Creator identity updates

Christopher Jones retains his existing creator draft identity and canonical slug; Topher is a searchable alias and `/creator-preview/topher` resolves to that same record. City Spud already existed as a creator candidate; his record now carries “President of Derrty Entertainment,” explicitly confirmed by DivineCreative, with links to St. Lunatics and Derrty Player. These are roster metadata updates, not new AVideo accounts, permissions or client-registry sync.
