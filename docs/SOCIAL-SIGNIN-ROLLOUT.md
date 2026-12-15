# Remaining social sign-ins

December 14, 2026. Google connection to the existing account and separate new-account creation were confirmed by the owner. Other providers still need their own credentials, frontend handoff implementation and acceptance; enabling the native plugin alone does not finish sign-in.

## Setup order and dashboards

Save credentials directly in [AVideo Plugins](https://media.divinemedia.us/plugins), never in chat, frontend code or this document. Use Divine Media branding and owned domains `divinemedia.us` and `media.divinemedia.us`; supply the site's current published privacy-policy URL. Confirm each callback against the live Configure description.

| Provider | Application dashboard | Native plugin / callback type | Setup and compatibility |
| --- | --- | --- | --- |
| Facebook | https://developers.facebook.com/apps/ | LoginFacebook / `Facebook` | Create/select the app with Facebook Login. App ID → id; App Secret → key. Identity permissions only: public_profile and email. Check the app's test/live availability. The installed adapter defaults to Graph v8.0; choose a currently supported API version through supported adapter configuration and verify before activation. |
| LinkedIn | https://www.linkedin.com/developers/apps | LoginLinkedin / `LinkedIn` | Add **Sign In with LinkedIn using OpenID Connect**. Client ID → id; Client Secret → key. Use the installed LinkedInOpenID adapter with openid, profile, email; the legacy adapter uses r_liteprofile/r_emailaddress. Do not request w_member_social merely to sign in. Keep the native callback spelling LinkedIn even if the adapter class changes. |
| Apple | https://developer.apple.com/account/ | LoginApple / `Apple` | Requires the appropriate developer account, a primary App ID associated with Sign in with Apple, a Services ID for the website, domain/return-URL registration, Team ID, Key ID and private signing key. Inspect the installed plugin's exact fields before entering them. Apple may return via POST; the session/state return must support that flow before enabling the button. Respect private-relay email and Apple's limited delivery of name data. |
| X | https://developer.x.com/portal/dashboard | LoginTwitter / `Twitter` | Installed adapter uses OAuth 1.0a. Configure compatible user authentication, callback, API key and secret. Confirm the current plan supports the required endpoints and email access; do not assume an OAuth 2 client or bearer token can substitute. Do not buy a plan without reviewing current requirements. |
| WordPress.com | https://developer.wordpress.com/apps/ | LoginWordPress / inspect global login route | OAuth Client ID and secret for WordPress.com. The native plugin also supports a separate custom WordPress-site password integration; leave that unrelated mode unconfigured. Do not enable password storage to implement social login. |
| Yahoo | https://developer.yahoo.com/apps/ | LoginYahoo / `Yahoo` | Client ID and secret; request only identity/profile information needed for login. Confirm verified-email availability before permitting new-account creation. |

For a confirmed callback type, the complete URL is:

`https://media.divinemedia.us/objects/login.json.php?type=TYPE`

For Facebook specifically:

`https://media.divinemedia.us/objects/login.json.php?type=Facebook`

## Account rules and acceptance

Reuse the session-bound, short-lived, one-use native/frontend handoff established for Google. Bind provider identity by provider plus stable subject. Never automatically merge by matching email, and never attach one manager identity to every managed artist. Existing users connect while signed into the intended account. A provider that lacks a verified email needs an explicit verified native-account enrollment path; it must not silently mark an arbitrary email verified. Provider-specific emailVerified representations must be normalized carefully (the installed LinkedInOpenID adapter returns a boolean, unlike Google's email-string representation).

Before an individual button becomes available, verify saved credentials without exposing their values, the actual provider authorization redirect, state/session binding and callback, explicit connection to an existing account, separate new-account creation where supported, denial/cancellation, returning login, correct content ownership/access and logout. Saved credentials are a checkpoint, not completed acceptance. Request no publishing, contacts or timeline permissions for ordinary sign-in.

## Live compatibility inspection

The live native audit found Google credentials present; Facebook, LinkedIn, X, WordPress.com and Yahoo client ID/secret fields are empty. Apple Services ID, Team ID and Key ID are empty. All six native provider plugins are enabled, which does not imply working login. Values were inspected only as configured/not-configured flags.

The installed Composer providers include Apple, Facebook, LinkedIn, LinkedInOpenID, Twitter, WordPress and Yahoo. The modern LinkedIn adapter is already available; an extra frontend authentication library is unnecessary. The remaining provider buttons stay unavailable until their own configuration and handoff checks pass. No purchase or provider consent was performed during this audit.

Official references:

- [Facebook web login](https://developers.facebook.com/docs/facebook-login/web/)
- [LinkedIn OpenID sign-in](https://learn.microsoft.com/en-us/linkedin/consumer/integrations/self-serve/sign-in-with-linkedin-v2)
- [Apple web configuration](https://developer.apple.com/help/account/capabilities/configure-sign-in-with-apple-for-the-web/)
- [WordPress.com OAuth](https://developer.wordpress.com/docs/oauth2/)
- [Yahoo OAuth](https://developer.yahoo.com/oauth2/guide/)

## Facebook implementation checkpoint

The [Facebook frontend return](FACEBOOK-LOGIN-FRONTEND-RETURN.md) is implemented and tested with synthetic sessions. A live saved-record/runtime recheck still found credentials absent after the owner reported setup complete; real provider start and consent remain pending. See that checkpoint before treating the Facebook button as active.

## LinkedIn implementation checkpoint — December 15

LinkedIn credentials are now saved in both the live native record and runtime. The [LinkedIn frontend return](LINKEDIN-LOGIN-FRONTEND-RETURN.md) uses the installed OpenID adapter and identity-only scopes. Fixtures passed for all three providers; real LinkedIn consent and account-return acceptance remain separate pending checks.
