# Google login and native account return

December 14, 2026. Uses the existing LoginGoogle Client ID/Secret and Hybridauth, with the registered native callback:

`https://media.divinemedia.us/objects/login.json.php?type=Google`

## User flow

- A signed-out user chooses **Continue with Google**. A new confirmed Google identity can create a normal native account with native defaults; it receives no administrator override.
- An existing user signs in with their Divine password and chooses **Your account → Connect Google**. This deliberately connects the verified provider identity to that account, preserving its username, email, permissions and media.
- An unbound Google identity whose email already exists in AVideo is asked to use password sign-in/recovery and Connect Google. Shared management emails cannot collapse several artist accounts into one Google account.
- Future sign-in uses the stored provider subject binding rather than a display name or mutable email. An inactive/deleted native account is rejected. Rebinding another account's identity or replacing an existing account's different Google identity is rejected.

Only Google with configured Web OAuth credentials and the installed return hook is offered on production. Other providers remain disabled. One-use completion, refresh and media-session authorization return the user to `/account`. Cancellation leaves the current account intact. Real provider consent and return must be tested by the account owner; fixture and policy tests do not certify Google app publishing/consent settings.

## Boundaries

`google-start` is same-origin POST with the existing native CSRF check. Its short-lived server record binds the initiating native session, CSRF proof, user and random tab state. The browser receives an opaque start ticket; provider state is isolated in a new native browser session. A small Google-only hook in the native callback delegates marked frontend flows to the adapter; ordinary native/provider flows are preserved.

Hybridauth handles Google state and token exchange. The adapter additionally requires a confirmed email and stable provider subject. OAuth tokens are never returned to the frontend. The completion code expires after 90 seconds, is single-use and requires the initiating session/CSRF/tab state. The native account login then rotates its session; the gateway writes only the HttpOnly Secure host cookie. Stable in-flight read responses do not rewrite old session cookies over the new login.

Ephemeral handoffs live outside the web root in `/var/www/tmp/divine-google`. Persistent subject/user bindings are guarded PHP records under `videos/.divine-private/google-identities`, directory 0700/files 0600. Include this directory in protected backups. Never export it to public catalogs, EPKs, Sanity or frontend bundles. Native account authority remains with AVideo. Identity storage is not artist delegation or an invitation workflow.

## Installation and verification

`ops/divinemedia/install-google-return.py` checks the inspected native callback and adapter hashes, backs up before applying, and installs only the Google marker hook and adapter files. Stage PHP lint and `backend/tests/google-contract.php` first. Credentials stay in LoginGoogle. Recheck/reapply the hook after native upgrades; a missing hook makes frontend Google unavailable rather than sending users into a broken return.

Validation covers verified-profile rejection, explicit linking, shared-email denial, inactive identities, session/CSRF/state mismatch, one-use expiry/replay and guarded file permissions. Browser fixtures cover signed-out login, existing-account connect, cancellation, token cleanup, session refresh and media authorization at desktop/mobile widths. Perform the real Google consent/new-user/linked-user/logout checks before declaring the provider fully accepted.

Rollback: restore the backed-up native callback/index and matching Netlify release, leaving protected bindings/account/media records intact. Do not delete accounts, reset passwords or change content visibility to roll back a UI integration.

Live start check: the production session API reports Google ready, and an anonymous same-origin start reaches `accounts.google.com` with the exact callback, provider state and `openid email profile` scopes. The installed AVideo uses Composer (`vendor/autoload.php`); the entry was corrected after live smoke exposed an obsolete library path. See [sanitized start verification](GOOGLE-LOGIN-START-VERIFICATION.json). This check stops before real consent; owner account-link/sign-in/logout acceptance remains a separate result.
