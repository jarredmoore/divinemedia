# Facebook frontend return

December 15, 2026. This adds Facebook alongside the working Google handoff without adding a runtime dependency. The shared identity storage implementation retains existing Google records and uses a separate Facebook identity directory and provider-qualified subject records. A matching email never automatically links an existing account; connect while signed into that account. New accounts require an email confirmed by the installed provider adapter.

Facebook uses its existing registered callback:

`https://media.divinemedia.us/objects/login.json.php?type=Facebook`

The native hook intercepts only marked, session-bound frontend Facebook flows. Other native callbacks and Google's hook remain intact. An opaque one-use entry ticket starts an isolated native OAuth session; Hybridauth validates provider state and token exchange. An opaque 90-second completion code returns to the account route with a Facebook-specific tab state. The initiating native session, CSRF, actor and random state must still match when finishing. Native session rotation and frontend media authorization refresh follow the existing Google route. Cancellation preserves the existing account. No provider token or app secret crosses into the frontend.

The installed Facebook adapter defaults to Graph v8.0. A small subclass pins its Graph and authorization endpoints to v24.0 and requests only email/public_profile. No posting or contacts scopes are requested. Provider app availability, test users and Meta's policies remain separate from the native plugin switch.

## Configuration checkpoint

The owner supplied public App ID 530706200734357 and reported setup complete. A subsequent live check of both the stored plugin record and runtime still found ID and secret absent. Values were checked only as booleans and a comparison with the supplied public ID; no secret was logged. The owner was asked to save/reopen LoginFacebook Configure. The frontend button remains unavailable unless the native plugin is enabled, credentials are present and the callback hook is installed. Saved credentials still require the real provider start and owner consent/return test.

## Verification and deployment

Frontend tests cover fixed destination, malformed response, cancellation, one-use tab state and isolation of Facebook vs Google returns. Browser fixtures cover desktop/mobile sign-in, explicit linking, cancellation, single completion, query cleanup and media-session refresh for both providers. Native Google and Facebook contracts cover shared-email denial, inactive accounts, explicit connection, conflicting identities, session binding, replay, expiry and guarded records. These fixtures do not claim real Facebook consent or new-account acceptance.

`ops/divinemedia/install-facebook-return.py` defaults to a plan, checks the inspected native callback/index/shared helper hashes, backs up changed sources, installs helpers first and the callback last. Native lint and contracts must pass before applying. Preserve both provider identity directories in backups. No credentials, user records or media files are edited by the installer.

Native deployment: lint and both identity contracts passed before installation; source backup `/srv/divinemedia/backups/facebook-return-20261215T162841Z`. The post-install Google authorization start remained successful. Real Facebook authorization remains blocked by absent saved credentials.
