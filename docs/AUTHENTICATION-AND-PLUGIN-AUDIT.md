# Authentication, managed accounts and plugin choices

Live audit: December 11, 2026. Source of truth is AVideo, not the public artist presentation.

## Today’s blockers

Initial December 11 finding: all seven installed login plugins (Google, Apple, Facebook, LinkedIn, X/Twitter, WordPress and Yahoo) were enabled but lacked app credentials. Google has since been configured and its existing-account connection and separate new-account creation were confirmed by the owner on December 14. See [the remaining-provider rollout](SOCIAL-SIGNIN-ROLLOUT.md) for the current setup and compatibility checklist. Frontend social buttons remain unavailable until a provider is configured AND its native-to-frontend session return is verified. A YouTube API key does not provide Google login.

SMTP was enabled with blank host, username and password, TLS and port 585. Automatic verification was off. Microsoft 365 domain ownership was verified in the connected tenant; a dedicated delegated application was registered for transactional mail and the owner completed consent. SMTP testing returned Microsoft error 535 5.7.139: SMTP AUTH is disabled for the tenant. That setting was preserved. The owner then authorized delegated Microsoft Graph Mail.Send. A small native mail factory now preserves AVideo message construction while sending through Graph, with protected server-side refresh tokens. AVideo’s real sendSiteEmail call was accepted by Microsoft; automatic signup verification is enabled. The owner confirmed receipt of the test message. A complete new-user verification/reset round trip still needs owner testing.

Password reset now includes the native CAPTCHA challenge. Signup rejects an empty native create result and no longer claims an email was sent unconditionally.

## Managed artist identities

Native inactive accounts: Murphy Lee (7), Nelly (8), Kyjuan (9), City Spud (10), Slo Down (11). Separate unique usernames; management contact is the supplied owner inbox. Random undisclosed passwords, no admin permission, no artist invitations. The private guarded managed-creator registry binds them to administrator 1.

Suggested aliases: murphy-lee@divinecreativegroup.com, nelly@divinecreativegroup.com, kyjuan@divinecreativegroup.com, city-spud@divinecreativegroup.com, slo-down@divinecreativegroup.com. These aliases have NOT been created or verified. Replace the temporary shared management contact with a unique controlled address per identity before social sign-in or artist handover. Do not link all five accounts to the manager’s OAuth email.

Studio’s Managed artists panel lists their native records. Administrators can assign their own private inactive uploads to an explicitly registered artist. It preserves IDs, files and playlist references. Public media cannot be reassigned through this action. Artist activation, mailbox reassignment and invitations are separate deliberate steps. No user impersonation or frontend-only role grants.

## Buy only what is needed

[Official marketplace](https://streamphp.com/marketplace/?tab=plugins#plugins). Public displayed USD prices, checked December 11, 2026; recheck checkout terms, taxes, support and updates before purchase. No purchase made.

| Capability | Current route | Recommendation |
| --- | --- | --- |
| Social login | Seven free native plugins | Configure provider apps; no bundle needed |
| Signup, email confirmation, reset | Native accounts + Microsoft 365 transport | Configuration and testing; no paid login plugin |
| Playlists | PlayLists installed and enabled | Keep existing native integration |
| Suggested / featured videos | Gallery and current catalog/Spotlight | Keep existing data and views; refine rules without buying a bundle |
| Static thumbnails | Existing encoder/native thumbnail path | Keep existing pipeline |
| Hover timeline thumbnails | Optional VideoThumbnails | Compare $29.99 with cost of building sprite/VTT generation |
| Automatic upload GIF/poster | Optional MP4ThumbsAndGif | $19.99 may be worthwhile; avoid duplicate processing |
| Direct-file access | Existing Azure authorization gate | Verify our protection; don’t install overlapping storage protection blindly |
| Creator quotas / paid memberships | Optional dedicated plugins | Evaluate when commercial tiers need enforcement |

### Vendor links and prices

| Product / docs | Displayed price |
| --- | --- |
| [MP4ThumbsAndGif](https://github.com/WWBN/AVideo/wiki/Automatic-Thumbs-(JPG-GIF)-on-direct-uploaded-MP4-videos) | $19.99 |
| [VideoThumbnails](https://github.com/WWBN/AVideo/wiki/VideoThumbnails-Plugin) | $29.99 |
| [SecureVideosDirectory](https://github.com/WWBN/AVideo/wiki/SecureVideosDirectory-Plugin) | $29.99 |
| [Subscription](https://github.com/WWBN/AVideo/wiki/Subscription-Plugin) | $59.99 |
| [FansSubscriptions](https://github.com/WWBN/AVideo/wiki/FansSubscriptions-Plugin) | $59.99 |
| [DiskUploadQuota](https://github.com/WWBN/AVideo/wiki/DiskUploadQuota-plugin) | $59.99 |
| [UserOTPLogin](https://github.com/WWBN/AVideo/wiki/UserOTPLogin-Plugin) | $19.99 |
| [All Plugins](https://streamphp.com/marketplace/?tab=plugins#plugins) | $1021.76 |

The All Plugins bundle displayed $1,021.76 (list $1,459.66). It is not required for the login, playlist and suggested-video priorities. Prices are vendor observations, not a recommendation to buy.

## Provider setup checklist

Use the live AVideo Plugins → Configure description as the callback authority. The normal native callback is `https://media.divinemedia.us/objects/login.json.php?type=PROVIDER`. Exact provider spelling matters (e.g. LinkedIn). Keep secrets in native configuration, never frontend source.

- Google: https://console.cloud.google.com/apis/credentials — OAuth client, consent screen, authorized domains and callback.
- Apple: https://developer.apple.com/account/ — Services ID, Team ID, Key ID, signing key and verified web domain; developer membership may have its own cost.
- Facebook: https://developers.facebook.com/apps/ — app, Facebook Login settings, callback and live/review status.
- LinkedIn: https://www.linkedin.com/developers/apps — correct supported sign-in product and scopes; verify installed adapter compatibility with current OpenID Connect.
- X: https://developer.x.com/portal/dashboard — app permissions, callback and provider plan requirements.
- WordPress: https://developer.wordpress.com/apps/ — OAuth client and callback.
- Yahoo: https://developer.yahoo.com/apps/ — OAuth app, credentials and callback.

Test each provider with a non-admin identity, cancel/denial, existing account linking, logout and return into the same frontend session. Do not equate plugin-enabled with working sign-in.

## Mail implementation and rollback

Native `objects/functionsMail.php` retains its existing composition logic and three mail-object creation sites, now routed through `divineCreateMailer()`. With the private Graph config absent, the factory returns native PHPMailer. No SMTP tenant protections were weakened. The mail helper uses a fixed Microsoft Graph endpoint, scoped delegated Mail.Send, TLS verification, no redirects, token rotation under a file lock and generic error responses. Server-only guarded credentials reside under `videos/.divine-private/mail/graph.php` with mode 0600; no token or secret is in Git or the frontend bundle.

Before/after source checks and private backups are retained under `/srv/divinemedia/backups/auth-activation-20261211T192241Z`. AVideo updates may overwrite the small factory hook, so recheck it on upgrade. Remove the credential file to disable Graph, or restore the backed-up native factory and previous API files for full source rollback. Preserve the native artist accounts and registry unless deliberately removing their identities. Neither a source rollback nor a mail transport change should delete media.

Deployment note: helper directories must be mode 0755 and helper PHP files 0644 so the application can load them. Credential directories remain 0700 and credential files 0600, owned by the web application user. A live permission error was corrected and the anonymous account API returned HTTP 200 again. The reusable `ops/divinemedia/install-graph-mail.py` enforces public-code directory modes, snapshots the factory and requires the inspected native source hash before applying. Validate the installed factory as the application user, not just root.

The existing unverified-email sign-in policy was not tightened globally, to avoid locking out existing unverified accounts. Verify existing contacts before a separate policy migration.
