import {discoveryRoutes,workspaceRoutes,normalizeRoutePath} from './site-routes.mjs';
const pages=new Set([...Object.values(discoveryRoutes),...Object.values(workspaceRoutes),'/privacy','/planet-derrty','/creators/divinecreative']);
export function isClientPage(path){const p=normalizeRoutePath(path);return pages.has(p)||/^\/(?:artists\/[a-z0-9-]+|articles\/[a-z0-9-]+|playlists\/\d+|watch\/\d+|category\/[A-Za-z0-9_-]+|channel\/[^/]+|creator-preview(?:\/[a-z0-9-]+)?)$/.test(p)}
export function navigateSite(href){
 const url=new URL(href,location.href);if(url.origin!==location.origin||!isClientPage(url.pathname))return false;
 url.pathname=normalizeRoutePath(url.pathname);
 if(!window.dispatchEvent(new CustomEvent('divine:before-navigate',{cancelable:true,detail:{href:url.pathname+url.search+url.hash}})))return false;
 history.pushState(null,'',url.pathname+url.search+url.hash);window.dispatchEvent(new PopStateEvent('popstate'));return true;
}
export function handleSiteLink(event){
 if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
 const a=event.target.closest?.('a[href]');if(!a||a.hasAttribute('download')||a.target&&a.target!=='_self'||a.dataset.fullReload!==undefined||a.relList?.contains('external'))return;
 const raw=a.getAttribute('href');if(!raw||raw.startsWith('#'))return;let url;try{url=new URL(a.href)}catch{return}
 if(url.origin!==location.origin||!isClientPage(url.pathname))return;
 if(url.pathname===location.pathname&&url.search===location.search&&url.hash)return;
 event.preventDefault();navigateSite(url.href);
}
