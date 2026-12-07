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

## DJ correction — December 4, 2026

Trife Trizzil is Nelly’s touring DJ, independently presented, not a member of Derrty DJs (owner correction). Removed cross-promotion that implied membership. Derrty DJs listing uses a transparent display export of the supplied `derrty djs.eps`; original source colors and lettering are retained. Historical roster poster is unchanged.

Star layers are modestly brighter (0.48 / 0.62 / 0.82); slow speeds, reduced-motion handling and hidden-tab pause remain. Backstage is now the fallback for visitors without a valid explicit or saved theme. Existing choices still take precedence.

Requested native playlist 377 order: 70, 74, 75, 76. Track 70 credits: Potzee (Spifwell), Blue Ghost (Taylor Made), Murphy Lee (St. Lunatics), supplied by DivineCreative. No additional Qour 03 affiliation is inferred from the initial transcription. Verified native playlist read returns `[70,74,75,76]`, all four as audio, with playlist visibility still private. Public record 70 API confirms the artist metadata. Original row and order backup: `/var/www/tmp/trife-credits-before-20261204.json` in AVideo. The post-update static cache helper call was unsupported; the changes committed successfully and both API/playlist readbacks independently verified them. Audio files and visibility are unchanged.

## December 4 creator correction and unlisting

Removed the current Nelly touring-DJ claim from Trife’s channel byline, description and creator preview at the owner’s correction. Derrty Player is unlisted from the creator directory, St. Lunatics navigation/rooms, and City Spud’s related links. Its direct route, existing media, previews and native permissions remain intact for design review. Unlisting is not an access restriction. The owner superseded separate verse previews with two complete guest tracks: Check and We’ll always rep St. Louis. Get Low 2 Da Flo remains a 90-second second selection. See PUBLIC-AUDIO-PREVIEWS.md.

## St. Lunatics logo and download

The supplied `lunatic head.jpg` (Drive `1XgYO2WoRCAwPrsJuIoh3TzMSx5sTeGq4`) now supplies the channel/creator listing thumbnail. A small uncropped version and explicit JPEG download are shown on the St. Lunatics channel. User confirmed City Spud drew the original and Jarred Moore digitized/adapted it, with Divine Media maintaining the digital archive. Both are credited on the page and in the downloadable JPEG’s XMP metadata. Copyright owner and licensing authority are not inferred from authorship or file possession. 2007–present is labeled as the digital archive/maintenance period, not the JPEG creation date or an asserted copyright term. The source PSD remains private. The downloadable JPEG preserves the supplied compressed image stream and adds only metadata; the thumbnail is a separate web display derivative.

## Additional St. Lunatics archive references

The channel’s archive section links separately to HipHop-N-More’s May 3, 2009 Navjosh post about Get Low 2 Da Flo (production credited there to Play-N-Skillz) and the supplied TikTok post by @rnb_hiphop_live. These are external source links, not copied articles, downloaded media or native uploads. TikTok did not expose usable title/author preview data during inspection, so performance details, dates and rights are not inferred. This coverage is separate from the Murphy Lee museum feature.
