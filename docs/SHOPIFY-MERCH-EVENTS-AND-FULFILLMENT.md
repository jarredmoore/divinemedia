# Divine Media commerce: merch, events and fulfillment

Research checked December 12, 2026. Public US prices below are USD, before tax, postage, payment processing and ticket fees; confirm provider checkout before buying. Nothing was subscribed to, installed or connected as part of this research.

## Recommended starting stack

Keep AVideo as the authority for creators, media, private catalogs, playlists and permissions; Sanity for editorial/product presentation and approved images; Shopify for merchandise, inventory, customer checkout, orders, discounts, refunds and fulfillment. Link the creator's own store rather than duplicate its checkout. Begin with Shopify's built-in shipping. Add ShippingEasy when multi-store imports, shipping rules or label workflows justify it. Use a ticketing app for event delivery and check-in.

Shopify covers a large commerce feature set, but it does not automatically provide AVideo media entitlements, artist royalty registrations, or a multi-vendor artist payout ledger. A Divine Media sign-in does not become a Shopify customer login without an explicit supported identity integration. Orders and email addresses do not grant protected-media access by themselves.

## Feature map

| Requirement | Shopify core | Extra app / work |
| --- | --- | --- |
| Merch | Products, variants (size/color), SKU/barcode, inventory, collections, discounts, checkout and order/refund administration | Print-on-demand or specialist production fulfillment optional; supplier charges separate |
| Artist storefront | Product collections, vendor field and product metafields; artist store links | Creator-specific display on Divine Media via Storefront API or approved product links |
| Shipping | Shipping profiles, locations, eligible carrier rates, labels, tracking and packing slips; availability varies by location | ShippingEasy for combined store orders, rules, printer automation and added shipping workflows; postage remains payable |
| Events | Sell an event as a product and process checkout | Ticket issuance, unique QR codes, wallet passes, attendee lists, check-in and ticket transfers require a ticketing app |
| Digital downloads | Checkout/order record | Shopify Digital Products app is listed as free; use delivery copies, not private original masters. Gated AVideo access needs a separate verified entitlement workflow |
| Admin | Products, inventory, orders, customers, refunds, reports, store settings and role-based access | Extra staff seats depend on plan; app permissions are separate; artist payout accounting is separate |
| Automation | Shopify Flow is free on Basic, Grow, Advanced and Plus | Flow's Send HTTP Request action requires Grow or higher. A custom verified webhook receiver can be designed independently |
| In-person sales | Shopify POS features depend on plan and setup | POS Pro is an additional charge per location; hardware separate |

## Cost snapshot

| Service | Published entry pricing / limits | Use here |
| --- | --- | --- |
| Shopify Basic | $39/month, or $29/month billed yearly | One owner operating the first store; no additional admin users included |
| Shopify Grow | $105/month, or $79/month billed yearly; 5 additional staff accounts advertised | When managers need their own staff access |
| Shopify Advanced | $399/month, or $299/month billed yearly; 15 additional staff accounts advertised | More complex reporting, international and carrier-rate needs; unnecessary for the first test |
| ShippingEasy Starter | Free; 25 shipments/month; provider pricing page advertises imports from up to 3 stores/marketplaces | Trial with low-volume merch; postage still paid |
| ShippingEasy Growth / Basic / Plus | Shopify app listing: $19.99 / 200 shipments, $29.99 / 500, $49.99 / 1,500 per month | Upgrade only after actual shipping volume and workflow demand |
| GM Event Ticketing On Demand | Free to install, $1 per ticket sold | Initial paid-event test, QR/wallet tickets and check-in |
| GM Event Ticketing Advanced | $19/month + $0.75 per ticket sold | Free-ticket issuance, event calendar and tiered ticket/add-on tools advertised |
| GM Event Ticketing Professional | $99/month + $0.50 per ticket sold | Own service fees, exchanges/date changes and additional email/automation features advertised |
| Shopify Digital Products | Free app listing | Optional delivery of approved downloadable copies |

A practical owner-operated start is Basic plus built-in shipping (or ShippingEasy Starter) and pay-per-ticket events. That is $39/month before processing, postage, per-ticket charges and any optional apps. Grow is the next step when independent staff logins are needed; do not share the owner password. Divine Media's service charge, creative work and any managed-fulfillment labor should be priced separately from these vendor costs.

## Creator/catalog fields to carry forward

Use a stable `creatorId` and `projectId` across AVideo, Sanity and commerce records. Keep store-specific IDs with their provider rather than treating a product as a media file.

- **Creator/store:** native AVideo user ID, public handle, legal seller/merchant of record (private), manager, Shopify store domain, collection IDs, inquiry contact, fulfillment owner, returns-policy link, currency and commerce status.
- **Merch:** Shopify product/variant IDs, creator reference, vendor, collection, SKU/barcode, title, description, approved display artwork and credit, size/color, price/currency, stock, weight, fulfillment location, shipping profile, tax/category flags, returns eligibility, production lead time and release availability.
- **Event:** creator/project references, Shopify product and ticket-type/variant IDs, title, timezone-aware start/end, venue/address or online location, accessibility details, capacity, age restrictions, ticket tiers, sales windows, check-in provider, cancellation/refund terms and contact. Use schema.org Event with a verified Offer and event status; do not publish unconfirmed dates or availability.
- **Digital/bundles:** deliverable/version, master-versus-display copy classification, licensing terms, download limit/expiry, media/playlist reference, entitlement rule, refund behavior, and evidence of rights clearance. An included soundtrack should be represented as part of its DVD/bundle, preserving the existing ownership/access policy.
- **Private operations:** order/provider IDs, line items, creator split agreement reference, payment/refund status, fulfillment status, tracking, ticket issuance/check-in status and audit history. Never surface addresses, customer emails, order exports or app secrets on public creator pages.

## Admin and integration design

1. Decide whether each artist is the seller through their own Shopify store, or Divine Media is the seller for one managed store. One store with creator-tagged products does not automatically split payouts among artists. Keep the seller, taxes, refunds, shipping responsibility and payout reporting explicit.
2. For the first managed creator, connect an existing store or use product links. Review merchant permissions and actual inventory before enabling purchase controls.
3. Add a small read-only product adapter for public product/variant/availability data; hosted Shopify checkout handles payment. Admin API tokens and customer/order data stay server-side. Sanity references approved product IDs and media instead of duplicating stock or order truth.
4. Receive order/fulfillment/refund webhook events server-side with signature verification, duplicate-event protection and an audit trail. Grant any protected media or ticket rights only from a verified paid/eligible order; handle refunds and cancellations explicitly. Keep private masters private.
5. If needed, connect ShippingEasy with fulfillment access for the intended stores/locations. Review its customer/address access and cancellation/label-refund process. AVideo doesn't need to store shipping addresses.
6. Give each manager a separate least-privilege account. Use Shopify staff roles, or properly scoped Partner collaborator access where eligible; collaborator access is not a way to share owner credentials. Keep AVideo creator permissions separate.

## First test before activation

One physical item with two variants, one event with a paid tier and a complimentary/guest case, and one approved digital-copy bundle. Verify inventory changes; checkout tax/shipping; confirmation and sender branding; packing slip/label/tracking; ticket issuance/check-in; cancellation/refund; protected-media entitlement behavior; and each manager's restricted access. Use provider test modes where available. This is the integration test list, not a claim that checkout or fulfillment is currently connected.

## Official sources

- [Shopify plans and pricing](https://www.shopify.com/pricing)
- [Shopify Shipping](https://www.shopify.com/shipping)
- [Shopify staff, roles and permissions](https://help.shopify.com/en/manual/your-account/staff-accounts)
- [Shopify Flow and plan limits](https://help.shopify.com/en/manual/shopify-flow)
- [Shopify Storefront API cart](https://shopify.dev/docs/storefronts/headless/building-with-the-storefront-api/cart)
- [ShippingEasy pricing](https://shippingeasy.com/pricing/)
- [ShippingEasy Shopify app, pricing and permission disclosure](https://apps.shopify.com/shippingeasy)
- [GM Event Ticketing Shopify app](https://apps.shopify.com/event-ticketing)
- [Shopify Digital Products app](https://apps.shopify.com/digital-downloads)

Nelly profile links were confirmed against [Real Nelly](https://www.realnelly.com/) and [Derrty Entertainment](https://derrtyent.com/). No customer data or new paid plugin was required for adding those public links.
