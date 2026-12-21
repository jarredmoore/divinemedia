# Persistent listening-room playback

The St. Lunatics speaker console remains on `/channel/st-lunatics`. Its audio engine now lives above the page routes, so the same audio element, queue, position and volume survive internal browsing. Planet Derrty, Derrty Player and Trife Trizzil use that shared listening-room session too. Opening another room does not select or autoplay its music; explicit playback replaces the current queue.

## Native AVideo features brought forward

The native `dm_player_preferences()` projection is now included in the existing session response. It contains bounded seek settings and boolean Hotkeys, Theater and FloatVideo availability, without plugin credentials. FloatVideo is already enabled on the live instance. The console exposes **Float player** and **Bottom tray** when native mini-player availability permits them. Disabling FloatVideo removes those controls; leaving a room then pauses its audio instead of leaving inaccessible playback running.

The floating card can be dragged by its move handle or moved with arrow keys while the handle is focused. The bottom tray includes transport, seek and desktop volume. Both control the same engine as the speakers. Return to playlist player restores the source room without restarting the track. While a room is in its normal page mode, leaving it automatically shows the preferred compact view. The dock's view preference is saved; queues, private URLs and account data are not saved in local storage.

Configured native Hotkeys and SeekButton settings apply to the focused console/dock: K toggles playback, and left/right arrows use AVideo's back/forward intervals. Input controls retain their own keyboard behavior. Browser media-session actions support playback, previous/next and seeking. Closing the player stops and clears its source and media-session metadata.

## Navigation and access

Recognized same-origin app links use browser history without replacing the document. Artist, creator, channel, playlist, editorial, discovery and workspace routes continue to have shareable URLs and back/forward support. Downloads, modified clicks, external links, native backend endpoints and static assets retain normal browser behavior. Workspace busy/unsaved-catalog guards can cancel internal navigation. This continuity applies within the frontend; a hard refresh, closing the tab or leaving the site ends the session.

The audio session retains native playlist order and the existing authorized native results. Only the already-approved public sample files are used for signed-out listeners. Ninety-second previews remain bounded, and preview completion does not advance into protected tracks. Natural next-track playback follows the existing room rules. A logout, expired session or change of account clears the engine and protected queue. Competing audible media pauses the listening room; decorative muted backgrounds do not compete.

The regular fullscreen media viewer and its video/PiP, lyrics, print and visualizer tools remain separate views. This change gives the listening-room playlists persistent float/tray controls; it does not claim that a hard browser navigation can retain a media element.

## Validation and deployment

`persistent-audio.cjs` checks desktop/mobile speaker retention, one unchanged audio element across artist/creator browsing and back/forward, no extra document navigation, float/tray/return, seek/volume/native hotkeys, movable floating controls, preview limits, unsaved-catalog cancellation and logout cleanup. `private-listening.cjs` checks authorized native playlist filtering/order, natural next playback, source clearing and disabled FloatVideo behavior. Existing media-board, audio-scene, creator and Google-return browser regressions were checked alongside route and public-preview contracts.

The native adapter's sanitized session addition was applied only after matching its inspected source hash and passing PHP lint. Backup: `/srv/divinemedia/backups/player-preferences-20261221T023904Z`. No native plugin configuration, media ownership, playlist membership or account role was changed by that source deployment.
