# Planet St. Louis listening room

The audio player now offers three futuristic looks alongside Artwork, Vinyl and Orbit. They share the existing native audio element, controls, permissions, preview timer, timed lyrics/captions and chapter tools. The view can be selected with `?audioLook=signal`, `ripple` or `grid`; explicit URL selection takes priority over the saved local preference. The default for a new visitor is Signal.

| Look | Reference direction | Implementation |
| --- | --- | --- |
| Signal | GSAP/Three.js/Inertia audio visualizer | Rotating wire globe, frequency ring and an actual playback-progress arc |
| Ripple | Three.js water-ripple shader | Soft blue/pink fluid-light contour driven by playback and captured audio energy |
| Grid | RetroFighter Gunship | Perspective neon horizon and moving grid; no game controls or ship models |

All three original demos were located in Websites and run in an isolated browser. GSAP's five canvases, Water's shader canvas and RetroFighter's scene rendered successfully. The new player is an interpretation using a small native WebGL renderer, one quad and a 128-byte frequency texture. It does not add Three.js, GSAP, Tweakpane or a new audio player package. MIT reference notices are included at `/licenses/audio-scenes.txt`; demo music, third-party scene images and game models are excluded.

## Brand background and controls

The background is the owner's city/planet film from `divinecreativegroup.com/#top`, served locally as WebM (about 1.6 MB) with MP4 fallback (about 2.6 MB). Only one format is selected. The poster is about 94 KB. No video source is assigned until the track starts playing and the view is visible. It stays muted, loops inline, pauses with the track/offscreen/hidden document, and releases its source on teardown or disabling the film. Data-saving devices start with the film disabled. Reduced-motion preference keeps the still view and poster. A user can also disable motion or the city film independently of audio playback.

Audio reactive captures the existing audio element's output into an analyser; the playing element is never rerouted into Web Audio. Capture failure leaves the original playback untouched and labels the animation as a motion visual. Visual intensity controls the scene only, never playback speed or volume. If WebGL is unavailable, the artwork, track controls and captions remain usable. Scenes stop scheduling frames while paused, offscreen, hidden or in reduced-motion mode. Draws are limited to 25 fps and device pixel ratio to 1.5. Audio contexts, capture tracks, shader programs, buffers, textures, observers and listeners are cleaned up on exit or source changes.

Catalog thumbnails remain static CSS/artwork. They create no player, video, canvas, analyser or animation loop per card. Print snapshots omit the decorative media and effects controls.

## Validation

`audio-scenes.cjs` plays a synthetic tone through the actual audio element and checks compiled native shaders, captured audio, one unchanged content source across looks, deferred/muted background, independent intensity, offscreen/pause/reduced-motion behavior and close cleanup. Separate cases refuse capture and WebGL while retaining audible playback. Desktop/mobile screenshots were visually inspected. Existing audio presentation and media-board tests cover the retained looks, timed seeking, chapters, print snapshot and native media cleanup. No real account, catalog ownership or media permissions are altered by these tests.

## Native media-origin analysis

Live playback verification found that cross-origin native audio played correctly but captureStream was unavailable without a CORS-mode request. Native audio now opts into `use-credentials` on the frontend origins already approved by the existing delivery gate. The attribute is set before assigning the source. This preserves private media cookies and existing authorization. Other media origins keep their existing playback mode and analysis fallback; no server allowlist or permission is widened.
