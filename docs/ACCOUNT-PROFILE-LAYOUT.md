# Account profile layout — 2026-12-14

The account route now imports the shared creator-profile stylesheet directly. Previously the upload-card and grid styles arrived only after the lazy creator page loaded, so a fresh account visit looked different and fields could exceed their fieldset.

The account form has a bounded 960px width, fieldset and grid children can shrink, upload cards stack on small screens, and input focus stays visible inside the panel. The programmatically focused workspace container no longer draws a page-sized outline. Account behavior, uploads and permissions are unchanged; no dependency was added.

Validation: production build; cold account route at 1440, 768 and 390px with image/social details expanded, field containment and keyboard focus assertions; existing desktop/mobile owner profile upload/save and non-owner visibility regression.

The owner also confirmed connecting Google to the existing account and creating a separate account. This is recorded separately from the still-unreported sign-out/returning Google sign-in test in GOOGLE-LOGIN-START-VERIFICATION.json.
