# Creator profile editing and image uploads

The public creator page exposes Edit profile only to its signed-in native owner. The API uses the authenticated user ID for every mutation; client-supplied ownership is ignored. Names, biographies, public images, support links and explicit social fields are editable. Login details, roles and private account fields are excluded.

Browser uploads accept source images up to 20 MB and prepare a JPEG display copy below 1.8 MB without changing the original. The protected multipart endpoint accepts at most 2 MB. Native account croppers use the same server normalizer, accepting their generated raster data up to 6 MB (within the native 8 MB POST limit). Both paths validate genuine raster images and dimensions, strip metadata, normalize to JPEG, and atomically store immutable versioned image paths. Previous images remain available. The delivery policy explicitly permits only the generated creator-ID/avatar-or-cover/20-hex-digest JPEG filename grammar; arbitrary userPhoto files and private media remain blocked. Unsupported input or storage errors leave the existing profile image intact.

The native `objects/userSavePhoto.php` and `objects/userSaveBackground.php` wrappers require the installed divine-api adapter. Deploy the adapter first. Back up the installed native files and verify their contents and hashes before replacing them: the current native release differs from this repository's older handlers. Preserve any future native authentication or CSRF checks when upgrading. Lint staged adapters and run the image, social and profile contracts before installation. The native adapter requires a logged-in native session, retains forbidIfIsUntrustedRequest, and validates a supplied Origin; the frontend endpoint retains its existing CSRF, origin and rate controls.

Social links use the native CustomizeUser base64-serialized externalOptions format. Only explicit public HTTPS fields are projected; updates preserve unrelated options and detect concurrent changes. Never expose externalOptions itself.

The public hero uses dm-profile-hero, separate from media-card dm-creator-cover. Failed catalog artwork uses curated fallbacks after the native image fails, so valid native thumbnail updates continue to win.

Validation: backend/tests/profile-{image,socials,contract} tests, frontend unit suite, and frontend/tests/browser/profile-editor.cjs (desktop/mobile real canvas upload, metadata save, refresh, non-owner hiding, hero width and thumbnail fallback). Existing creator-landing and publishing-sync browser regressions also apply.
