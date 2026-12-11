# Studio sender, communications and social-app setup

December 11, 2026.

## Studio address

`studio@divinemedia.us` already exists as an enabled Microsoft directory identity, display name Divine Media©. `jarred@divinemedia.us` is an existing secondary address. No duplicate identity was created. The directory’s Exchange service plans showed Removed/Deleted; this does not establish the current Exchange recipient type or confirm a usable mailbox.

Keep the working, consented Microsoft Graph sender in place until Studio’s mailbox is verified. Do not merely change the From header: the authenticating mailbox or its authorized Send As delegate must be allowed to use that address.

In [Exchange admin → Mailboxes](https://admin.exchange.microsoft.com/#/mailboxes), check the existing recipient. If it is a functioning shared mailbox, use the existing mailbox and grant the approved manager Full Access plus Send As. If it is a user mailbox, inspect its license and current state before converting or assigning anything. Do not delete/recreate the directory identity, reset its password, buy a license or weaken tenant SMTP settings as a shortcut.

For delegated shared-mailbox sending, Microsoft Graph needs the appropriate shared-send scope and Exchange Send As authorization; the current personal Mail.Send consent alone is not proof of shared-mailbox access. Alternatively, a functioning licensed Studio mailbox can consent directly. Confirm inbound receipt, an outbound test, reply address and token renewal before switching the site sender.

## Communication templates

Source: `backend/divine-mail/communication-templates.json`.

Eight templates cover welcome/verification, reset, account ready, managed-artist invitation, processing complete, review request, support acknowledgment and catalog-intake receipt. They are drafts. Existing AVideo verification/recovery delivery remains active; these draft messages are not automatically dispatched.

Use public stage/display names in outgoing mail. Private legal/name references stay in the admin-only managed registry. Native AVideo tokens remain authoritative for verification/reset; do not invent a new token or put originals, storage URLs or passwords in email. Invitations need a real claim-link workflow and an explicit approved recipient, not an ordinary profile URL.

Keep transactional mail separate from marketing subscriptions. Avoid duplicate welcome mail when a verification message already welcomes the user. Build support auto-reply suppression before enabling it: no replies to auto-submitted/bulk/list mail, bounces, no-reply addresses or the site’s own messages; acknowledge once per thread/window and impose sending limits. An Outlook out-of-office message is not a complete support-ticket system. No inbound auto-reply rule has been enabled.

## Social apps: Google first

1. Open [Google Auth Platform](https://console.cloud.google.com/auth/overview?project=divine-creative) in the existing `divine-creative` project.
2. Configure Branding for Divine Media. Choose an account you control for the developer/support contacts. Use the approved site/privacy URLs and owned domains. Support-contact choices may be limited to your Google account/group identities.
3. Choose an External audience for public creators. Test with approved test users if Google keeps the app in testing. Review current Google publishing requirements.
4. Request only identity scopes: `openid`, `email`, `profile`. YouTube import is separate and does not need broader sign-in permissions.
5. Create an OAuth client of type **Web application**. Native callback: `https://media.divinemedia.us/objects/login.json.php?type=Google`. Confirm against the live plugin’s Configure description before saving.
6. Enter the client ID and secret directly into [AVideo Plugins](https://media.divinemedia.us/plugins) → LoginGoogle → Configure. Never paste secrets into chat or commit them to the frontend.
7. Test cancel/denial, new and existing user linking, return into the frontend session, private-media access and logout before enabling the frontend button. The cross-origin frontend session-return bridge still requires implementation/verification; configuring the plugin alone does not finish that work.

Then repeat provider-specific app setup for Apple, Facebook, LinkedIn, X, WordPress and Yahoo using the links in [the plugin audit](AUTHENTICATION-AND-PLUGIN-AUDIT.md). Apple’s developer program and other providers can have their own fees/policies; free AVideo plugin does not mean the provider’s entire service is free.

## Managed names

The supplied alternative/full names belong in the guarded server-side artist registry and its admin-only projection. They do not replace public stage names, login usernames or per-artist email addresses. No private name reference is copied into public schema, OG data, EPKs or mail templates by this change.
