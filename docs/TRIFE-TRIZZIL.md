# Trife Trizzil — DJ creator and native playlist

December 3, 2026. Frontend feature branch `feat/trife-trizzil-and-derrty-brand`; no frontend production deployment in this change.

## Completed native operations

- Imported three original MP3 mixes as native audio records **74, 75, 76**, inactive/private for review, owned by managing account 1. Source bytes verified by SHA-256. Embedded iTunes tags, recording comments, duration and technical stream metadata are retained in native descriptions and the private intake manifest.
- Created native private playlist **377**, “Trife Trizzil — Mixes & Drops,” with members **74, 75, 76, 70**, displayed in native playlist order. Playlist management remains in the existing AVideo-backed Studio.
- Corrected existing record **70**, “We'll always rep St. Louis,” from native `video` to `audio`. It already contained only an MP3 audio stream. No conversion, replacement, re-encode, ownership or visibility change. Records 71 and 72 contain actual video and were left untouched despite similar titles.
- No Encoder jobs started. Valid MP3s use registered native source paths directly, compatible with normal Encoder intake if later required.
- New files and private playlist deny anonymous access (404 and 401 respectively). Authenticated native projections resolve all three MP3 sources. See TRIFE-AUDIO-VERIFICATION.json.

Private server journal and backup: `/srv/divinemedia/private-imports/trife-trizzil-20261203/`. This includes the original record-70 row, imported source manifests and source hashes. The guarded CLI helper is `ops/divinemedia/import-trife-audio.php`; it is not an HTTP handler. It validates owner/source/status, preserves originals and is intended only for this reviewed intake. Native source downloads used short-lived references, not embedded credentials or a new public media host.

## Creator and playlist presentation

`/channel/trife-trizzil` is the managed DJ creator presentation, with a lightweight, original dark vinyl/turntable SVG as its fullscreen background (the Champ artwork was removed at the owner’s request). It references existing native playlist membership dynamically, so added audio appears after Refresh playlist without a source-code change. All/Mixes/Tracks/Drops & short clips filters are available, along with normal account-based upload and playlist management. Explicit source metadata marks the imported mixes; short unclassified audio is shown as a short clip, not assigned an invented artist credit. No drop files have been supplied or fabricated.

Trife Trizzil is added as a creator/DJ roster entry, not a project. There are now 18 creator candidates and 33 channel/project candidates. No independent native User/login has been provisioned; DivineCreative continues managing the native playlist. Provision the real creator identity and delegation through AVideo before inviting an artist account. Frontend creator references never grant permissions or transfer ownership.

The new playlist is private; its existing St. Louis member retains its prior public visibility outside that playlist. Do not describe every member as newly private or imply the private playlist revokes existing public access.

## Derrty branding

The white-backed **Derrty Logo.jpg** display has been removed at the owner’s request. Planet Derrty and Derrty Player use the existing cosmic artwork until a suitable transparent/vector mark is supplied. The purple D inside the player record remains. Planet Derrty is not restored to header/sidebar navigation.

## Source folders and metadata

The Champ artwork and original St. Louis MP3 are in the Trife creator folder; the three mixes are in its “TRIFE TRIZZILS OLD SCHOOL 20 min mixxz” child. Duplicate ZIP archives are not imported again. DJ credit is creator-provided; original mix tags are preserved, and no performers, photographers or rights ownership are guessed from the folder name. Native identities, playlist permissions, media records, categories and tags remain authoritative; schema.org is descriptive, not an authorization layer.

## Private playlist preview correction

The native adapter previously requested only viewable-status rows even for editors, so an owner’s private playlist omitted inactive audio drafts. The adapter now checks `Video::canEdit` for each native member: authorized editors can preview inactive rows; everyone else retains native viewability filtering. Playlist access still requires native permission. The change is guarded, PHP-linted and backed up on Azure, with automatic rollback if the native playlist does not resolve all four expected audio members. This affects the existing read adapter only; it does not publish media or bypass the delivery gate.

December 4 preview release supersedes the prior public-status note for record 70: its full recording is now inactive/private and only a separate 90-second excerpt is public. See PUBLIC-AUDIO-PREVIEWS.md.
