> Current update: the planet backdrop has been removed in favor of DCG black. Fixed transparent controls overlay hero artwork. Historical theme details below describe the earlier cosmic treatment.

# Cozy Creative

Cozy Creative is the display name of the existing Default/Cozy theme. Keep the stored theme value and shared cookie as `default`; accept `?theme=cozy-creative`, `?theme=cozy`, and existing `?theme=default` links. No preference migration is required.

The owner's exact warm `bg4.jpg` artwork from DCG CIC is delivered as a 303,762-byte WebP. It begins below the site's header and continues behind the hero, featured content and catalog. The sidebar/header remain readable, the sidebar stays collapsed on load, and Divine yellow action buttons keep their black play glyphs. Dark card surfaces preserve text contrast over the artwork.

`CosmicBackdrop.jsx` and its shared CSS now provide the same subtle parallax and three-layer stars for Cozy Creative and Planet Derrty. Movement stays capped at 32 px, pauses in hidden tabs or data-saving mode, and is static for reduced motion. No new library, WebGL or continuous JavaScript rendering loop is introduced. The existing channel star URLs are retained for cached-client compatibility; both pages use the shared tile assets.

Other themes and the custom artist pages do not receive the warm background. Theme switches remove the backdrop and its event listeners. Native audio, ownership, private delivery, uploads and Encoder intake are unchanged.

## Verification and publication

Build and unit tests cover the new alias and previous saved preferences. Browser checks cover desktop/mobile sizing, stars, scroll motion, reduced motion, theme switching, and Planet Derrty's private player. The prepared native shell source renames its picker and accepts the alias too; Netlify previews do not deploy that Azure asset. When approved for production, deploy the frontend and back up/update the three theme-only shell assets (`shell.js`, `head.php`, `legacy-entry.php`) on Azure so the native picker label matches, then verify both hosts. No database or media migration is needed.
