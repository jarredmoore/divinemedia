# St. Lunatics embedded listening room

Replaces the separate browser-native audio bars in the St. Lunatics “Hear the sound” section with the existing Planet Derrty transport and playlist in an embedded presentation. Uses the same player implementation, native playlist 372, existing authorized reads and approved guest media. No second page header, hero, main element, account workspace or backend player is introduced.

Desktop: record with purple D, two speakers, active track, play/pause, previous/next, seek, elapsed/total time, volume and selectable playlist. Mobile: record stacked above the controls with speakers hidden. Visible keyboard focus, reduced-motion record behavior and charcoal fallback are retained.

Check remains a complete guest track. Get Low 2 Da Flo remains a separate 90-second guest preview. Signed-in access to the remaining collection uses existing AVideo permission checks, and the parent page retains its account overlay. The artwork, media-wall hero video and press sections are preserved.

While testing seek, fixed reselecting the currently loaded track: keep its loaded duration and restart it instead of clearing duration without a new metadata event. Selection now normalizes previous/next wraparound before comparing the active index.

Validation: 62 frontend unit tests and Vite build. Browser playback at 1440/390/320 px verifies complete Check, preview switching, seek with pointer interaction, volume, previous/next, sign-in overlay, one H1/main shell, no browser-native audio bars, no horizontal overflow and no page errors. Test: frontend/tests/browser/st-lunatics-player.cjs.

Frontend preview/feature branch only until approved for production. No native record, source file or access setting was changed.

## Mobile background autoplay

Adds explicit autoplay, muted/defaultMuted and inline playback setup to the existing media-wall background. Retries playback on canplay and pageshow, while preserving the native pause state in the button. Keeps explicit user pause, hidden/offscreen pause, data-saver and reduced-motion behavior; poster and manual play button remain available when browser policy blocks autoplay.

Verified against the actual public media-wall source in a Chromium mobile emulation without autoplay-policy overrides or a user gesture. Also verified manual pause, restored-page pause, offscreen pause and reduced-motion poster. This does not establish behavior on a physical iPhone in Low Power Mode; browser/system autoplay restrictions still apply.

Browser check: `ST_LUNATICS_URL=<preview channel URL> node frontend/tests/browser/st-lunatics-autoplay.cjs` (provide PLAYWRIGHT_MODULE when needed). Frontend-only change; no media source or permission changes.
