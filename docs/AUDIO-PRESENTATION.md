# Audio presentation

The fullscreen media board offers Signal, Ripple, Grid, Artwork, Vinyl and Orbit views for native audio. Signal is the first-visit default; saved appearance choices are retained. The `audioLook` URL parameter selects a shareable appearance. The appearance choice is stored on this device; switching looks retains the same audio element, source, position, previews, captions and permissions. Native audio controls remain available.

Audio catalog cards use their existing artwork, a static record treatment and an AUDIO badge. No player, canvas, extra audio request or ongoing animation is created per card. Keyboard focus has a visible outline.

Orbit has an explicit live-spectrum opt-in. It captures the currently playing element's output with the browser captureStream API and analyzes that stream with a small native AudioContext. The original element is never rerouted through Web Audio. Some browsers and protected sources refuse capture; these retain ordinary playback and show an honest artwork-motion fallback. Frequency drawing runs only while playing and visible, respects reduced motion, and is limited to 25fps. Analysis contexts and capture tracks close on source change, disabling the effect, leaving Orbit or closing the viewer. Vinyl rotates only while playback is active; reduced motion disables rotation/glow animation.

Reference inspected: Divine Media / Images / Themes / IMG_0167.MOV (circular artist image and light-line audio presentation), plus the supplied television navigation photographs. All new UI and CSS are original; no third-party visualizer or theme library was added. The newly located Websites demos have now informed the [Planet St. Louis listening room](PLANET-AUDIO-ROOM.md), including licensed visual references, native shaders and the owner’s city film.

Verification: frontend unit suite, desktop/mobile media-board regression, and browser/audio-presentation.cjs. The latter plays synthetic sine-wave audio, verifies real captured-frequency drawing, checks style changes retain position, confirms reduced-motion behavior and confirms contexts close on exit. The board regression also verifies capture-unavailable fallback leaves native audio playing.

The St. Lunatics/Planet Derrty speaker consoles also have a [persistent listening-room session](PERSISTENT-LISTENING-ROOM.md), with native-configured floating and bottom-tray controls while browsing internal pages. Their presentation is retained on the channel page.
