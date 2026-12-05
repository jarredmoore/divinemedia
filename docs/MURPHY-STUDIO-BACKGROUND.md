# Murphy Lee full-screen studio background

Uses the owner-selected Murphy-Lee.jpg photo from the existing Murphy Lee/images Drive folder as the artist hero background. The public display is a metadata-stripped WebP at the source’s 2558 × 1699 dimensions, high quality (94), approximately 460 KB. No upscaling, generative alteration or aggressive downsizing. The original JPEG is not committed, bundled, deployed or linked from the page; the source remains in Drive/private workspace.

The display copy is intentionally public and can be saved or screenshotted like any public image. This change does not claim download prevention, watermarking, expiring links or DRM. No right-click/drag restrictions or raw-image navigation are added. Existing access to the Drive original is not changed by this frontend change.

Hero fills at least one viewport, uses the entire available width, with light gradients for readable white text and a mobile crop focused on the face. The secondary boxed portrait is hidden only in this hero; directory portrait and all release artwork stay intact. No media playback, checkout or native AVideo permissions change.

Validation: Vite build and visual/browser checks at 1440/390/320 px verify full viewport height, original display dimensions, no horizontal overflow and no image navigation anchor. Preview release only until approved for production.

Parallax: photo drifts behind fixed hero copy on scroll, capped at 64 px desktop / 30 px mobile. Extra image coverage prevents exposed edges. Passive scroll events schedule one animation frame only when needed; no perpetual animation loop. Hidden/offscreen, reduced-motion and data-saver states disable the effect; listeners and frames are cleaned up on navigation.
