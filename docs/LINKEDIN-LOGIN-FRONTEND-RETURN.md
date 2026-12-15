# LinkedIn OpenID sign-in

December 15, 2026. The live native plugin record and runtime both have a configured Client ID and secret. Their values are not included here. The installed Composer LinkedInOpenID adapter supports the current userinfo endpoint and returns `email_verified` as a boolean.

This integration uses that adapter with only `openid profile email`. It does not use the legacy LinkedIn scopes or request posting permissions. The callback remains the one registered in the provider app:

`https://media.divinemedia.us/objects/login.json.php?type=LinkedIn`

The frontend return follows the same native flow as Google/Facebook: session-bound one-use start ticket, isolated provider browser session, Hybridauth state/token validation, one-use 90-second completion code, initiating session/CSRF/actor checks and native login/media authorization refresh. The LinkedIn tab state, grant purpose and identity records are separate from the other providers. Google record naming and storage remain compatible. Existing users must connect from the intended signed-in native account; matching emails never automatically merge accounts.

LinkedIn profile normalization accepts only the actual boolean `true` for email verification, then validates the email and stable subject using the shared bounded profile rules. A string such as `"true"`, false or missing verification is rejected. No new frontend runtime dependency is added.

## Validation and rollout

The 106 frontend tests passed, including fixed destination, malformed responses, cancellation and tab-state isolation. Desktop/mobile browser fixtures passed login, explicit account connection, native return, single completion, query cleanup and media-session refresh for LinkedIn, Google and Facebook. Native PHP lint and all three provider identity contracts are required before the installer applies any change. These fixtures do not establish real LinkedIn consent or account acceptance.

`ops/divinemedia/install-linkedin-return.py` checks the inspected callback, index and shared helper hashes, backs up sources and adds only the marked frontend LinkedIn callback. It preserves Google's and Facebook's hooks and other unmarked native login flows. It does not edit provider credentials, account records or media. The LinkedIn button is conditional on native plugin/credentials/callback readiness. Final acceptance requires the real provider authorization start, existing-account connection, returning login, correct content and logout.

Native deployment passed PHP lint and all three identity contracts before installation. Source backup: `/srv/divinemedia/backups/linkedin-return-20261215T165331Z`. Real provider start and owner consent are still pending this checkpoint.
