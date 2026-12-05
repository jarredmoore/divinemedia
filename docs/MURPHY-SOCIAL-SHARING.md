# Murphy Lee social sharing

Canonical public page: https://divinemedia.us/artists/murphy-lee

Vite emits a route-specific `artists/murphy-lee/index.html` from the same built app shell, with Murphy’s title, description, canonical URL, Open Graph and Twitter large-image card metadata. Netlify serves this static HTML before the SPA fallback, so social crawlers do not need JavaScript. Other routes retain their normal app shell. No bot detection, runtime SSR or extra dependencies.

Sharing image: `/artists/murphy-lee/murphy-studio-og-v1.jpg`, 1200 × 630 JPEG, ~134 KB. Derived from the already approved public display copy, not the private source JPEG. Versioned filename supports future image refreshes. OG image is intentionally public for sharing crawlers; original source remains outside the repository and bundle.

Validation: 63 tests and Vite build; actual Netlify preview GET with Facebook crawler user-agent for no-slash, trailing-slash and query-string forms returns Murphy metadata plus built app assets. Image returns HTTP 200, image/jpeg. Inspected the generated card composition. Existing social-platform cached previews may need a rescrape; correct live metadata cannot forcibly purge third-party caches.
