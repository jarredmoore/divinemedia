# DivineCreative creator page and articles

Public route: `/creators/divinecreative`; listed first as a creator card in `/creators`. Native identity remains AVideo user 1, channel `DivineCreativeGroup`, display name Jarred Moore.

The page reads the native channel API for the public name, channel handle, biography, avatar, banner, support/website link, follower count/follow state and viewable media. Public links in the biography are displayed as links; legacy encoded paragraph tags are decoded into plain React text. No account email, address, phone, birth date, administrative role, token or private externalOptions is exposed. Staff/business data stays in the existing authorized Digital Portal. The page supports following via the native account action, sharing, printing, media-type filters, pagination and the shared media board. Public views do not grant access to private catalog assets.

The original Murphy Lee / St. Louis Sound feature is published as AVideo article **115**, owned by user 1, slug `murphy-lee-st-louis-sound`, published December 12, 2026 at 13:16:28 UTC. It was created through the native Video model with the existing Articles plugin active; no other catalog rows or ownership were changed. The article's historical event date remains August 28, 2021 and is separate from publication time. Its existing canonical editorial route and image credits are retained. Native articles now render as readable text with paragraph breaks and source references rather than trying to load a video.

Nelly's artist page carries official website, Derrty Entertainment, Instagram, TikTok, Facebook, YouTube and X links sourced from the two official sites supplied by the owner. Those public links are also synchronized into the managed native Nelly identity's biography without replacing existing biography text, changing login state or transferring media.

Commerce vendor research and the proposed fields/admin split are in [SHOPIFY-MERCH-EVENTS-AND-FULFILLMENT.md](SHOPIFY-MERCH-EVENTS-AND-FULFILLMENT.md). No paid commerce service or checkout connection was activated.

## December 13 follow-up: frontend editing and image repair

Sign in on `divinemedia.us`, open `/creators/divinecreative` and choose **Edit profile**. Only the native owner sees this editor. Display name, biography, public social links, avatar and cover are saved to AVideo. The API binds writes to the authenticated account; sign-in details and private account fields are excluded. Native public social links are projected from an explicit whitelist, never the complete externalOptions record.

The hero now uses its own class rather than a media-card width rule. Long biography URLs and catalog titles wrap on mobile; failed catalog/playlist artwork uses a fallback only after the native image fails. The supplied blue cosmic cover is saved as a public display derivative.

Browser image preparation resolves the 20 MB source UI / 2 MB upload mismatch, and native account croppers share the server normalizer. Generated immutable JPEG paths are admitted by a narrow media delivery rule. Originals and existing media permissions remain intact. See [image operations](../ops/divinemedia/creator-profile-images.md), [native publishing](NATIVE-PUBLISHING-WORKFLOW.md) and [weekly recap](DEVELOPMENT-WEEK-2026-12-07.md). PRs #117–119.
