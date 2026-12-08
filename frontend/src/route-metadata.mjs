import {socialPages} from '../build/artist-social.mjs';
import {workspaceRoutes,normalizeRoutePath} from './site-routes.mjs';
const origin='https://divinemedia.us';
export function applyRouteMetadata(path){
 path=normalizeRoutePath(path);
 const page=socialPages().find(p=>new URL(p.url).pathname===path);
 const privatePage=Object.values(workspaceRoutes).includes(path)&&!['/channels','/categories','/live','/shop'].includes(path);
 const set=(selector,attributes)=>{let el=document.head.querySelector(selector);if(!el){el=document.createElement(selector.startsWith('link')?'link':'meta');document.head.append(el)}for(const[k,v]of Object.entries(attributes))el.setAttribute(k,v)};
 set('link[rel="canonical"]',{rel:'canonical',href:origin+path});
 set('meta[name="robots"]',{name:'robots',content:privatePage||page?.noindex?'noindex, nofollow':'index, follow'});
 if(page){let schema=document.getElementById('dm-route-schema');if(!schema){schema=document.createElement('script');schema.id='dm-route-schema';schema.type='application/ld+json';document.head.append(schema)}schema.textContent=JSON.stringify({'@context':'https://schema.org','@type':'WebPage',url:page.url,name:page.title,description:page.description});document.title=page.title;set('meta[name="description"]',{name:'description',content:page.description});for(const[k,v]of Object.entries({title:page.title,description:page.description,image:page.image,'image:secure_url':page.image,'image:alt':page.alt,type:page.type||'website',url:page.url}))set('meta[property="og:'+k+'"]',{property:'og:'+k,content:v});for(const[k,v]of Object.entries({title:page.title,description:page.description,image:page.image,'image:alt':page.alt}))set('meta[name="twitter:'+k+'"]',{name:'twitter:'+k,content:v})}
}
