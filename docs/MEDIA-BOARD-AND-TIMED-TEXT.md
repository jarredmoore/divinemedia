# Media board, timed text, Cinema and printing

December 12, 2026.

## Source projects examined

The supplied Divine Media Drive folder contains Weston Ruter’s HTML5 Audio Read-Along, Brad Traversy’s MIT-licensed Netflix landing-page clone, and the MoLab default/media viewers. The read-along was run locally with its supplied audio and 385 word timings. Its useful model is explicit timing data linked to native media time; it does not create lyrics or infer alignment. The Netflix reference is a landing-page/tab demo, not a full catalog engine. The MoLab media example uses Azure Media Player 2.1.0, overlays and timeline controls; the old default viewer also uses jQuery 1.4.2.

Production uses an original React/browser implementation, reusing the app’s native player and existing HLS support. None of those old player libraries, Netflix logos or sample Bible recordings/text are bundled into production.

## One media board

Catalog/artist selections and channel media dialogs share a full-viewport board. Native audio, video, existing provider embeds, images and PDFs use their existing permission-checked sources. One native media element plays per board. The browsing root is hidden/inert, background media is paused, Spotlight is suspended and background catalog refresh waits. Closing unmounts the player, releases its media source, restores focus and keeps the native watch/share route behavior. The separate photography artwork/lightbox views keep their gallery navigation and now include printing.

Headings use bounded, wrapping type. Audio uses the same player controls and timed-text panel as video; the dormant duplicate home-page audio dock path was removed. No dependency was added. Existing `hls.js` remains dynamically loaded only when needed for HLS.

## Studio intake

Open **Your media → Lyrics, captions & chapters** on the relevant native record, or use the same field after an upload. The editor loads only when expanded. Paste or import `.lrc`, `.vtt` or `.srt`; save before reopening the media board.

- Lyrics: `[00:12.50] First line` and `[00:18.00] Next line`.
- Word timing: `[00:12.50]<00:12.50>First <00:13.10>word`.
- Captions: standard WebVTT or SRT, including explicit cue ends.
- Chapters: LRC section titles or chapter cues in VTT/SRT.

Supplied timings drive highlights, optional follow scrolling and click-to-seek. Caption text is attached as a native browser text track; CC toggles it. Chapter navigation seeks without forcing playback. Reduced-motion preferences are preserved. Provider-owned iframe players retain their provider captions; custom timing synchronization into external iframe players is not implemented by this release.

Text follows the native media visibility and edit permissions. `timed-text` uses the existing session/CSRF gateway. Public/private access is checked with `dm_video` before reading; writes additionally require native edit permission. Guarded files under `videos/.divine-private/timed-text/<id>.php` use mode 0600, revision conflict detection, locks and atomic replacement. Source text is bounded to 120 KB per track / 240 KB total. No original media, ownership, categories or publishing status changes. Back up this private directory with the existing catalog storage.

No lyrics or timing claims are fabricated for existing releases. Add approved text/timings to the chosen record to make its read-along visible.

## Cinema

Choose **Cinema** in the hamburger menu, or use `?theme=cinema`. This optional Divine Media view uses the existing Spotlight dataset, image/video hero, creator rows and library controls, with smooth native horizontal trays and a dark palette. It does not change the default Backstage preference. Native backend links map Cinema to Code Black until backend theming supports it directly.

## Printing

The menu exposes **Print page / Save PDF**. Media boards, media records, image viewers and artwork lightboxes expose a matching record/image action. It prepares a temporary local snapshot with the selected content and canonical page path, removes playback controls and sensitive password/hidden inputs, preserves readable field values and artwork, and invokes the browser print dialog. The user can choose a printer or Save as PDF. Nothing is sent to a third-party print service, and permissions are not changed.

PDF pages use the built-in PDF viewer’s own print/save controls; the record-print action prints the surrounding record/details. No PDF rendering library is installed. Some mobile browsers have limited inline PDF support. The viewer stays on the site and does not navigate an image click to a standalone CDN address.

## Validation

Frontend parser tests cover LRC repetition/offsets/clearing, word timing, VTT/SRT, markup handling, seek boundaries and size limits. PHP contracts cover guarded persistence, conflicts, permissions and media gate ordering. Desktop/mobile browser checks cover one active media element, timed seeking and chapters, print snapshot/cleanup, focus/Escape, Cinema preference, PDF containment and heading sizing. These use synthetic media/text; real creator lyric alignment still needs review against the actual recording. Original projects remain local research artifacts.
