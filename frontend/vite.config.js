import {privacyMarkup} from './src/privacy.mjs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import {artistSocialHtml,socialPages} from './build/artist-social.mjs';
// Local development only. The proxy never ships in the production bundle.
export default defineConfig({
 plugins:[react(),{name:'public-route-social-html',enforce:'post',generateBundle(_,bundle){const index=bundle['index.html'];if(!index||typeof index.source!=='string')this.error('Built HTML is missing');const policy=artistSocialHtml(index.source,{url:'https://divinemedia.us/privacy',title:'Privacy & Rights | Divine Media',description:'How Divine Creative Group and Divine Media handle personal information, private catalogs and creator rights.',image:'https://divinemedia.us/social/divine-media-og-v1.jpg',alt:'Divine Media'}).replace('<div id="root"></div>','<div id="root">'+privacyMarkup()+'</div>');this.emitFile({type:'asset',fileName:'privacy/index.html',source:policy});for(const page of socialPages()){const path=new URL(page.url).pathname;if(!/^\/(artists|channel|library)\/[a-z0-9-]+$/.test(path))this.error('Invalid social route');this.emitFile({type:'asset',fileName:path.slice(1)+'/index.html',source:artistSocialHtml(index.source,page)})}}}],base:'/',
 server:{proxy:{'/avideo-local':{target:'https://localhost',changeOrigin:true,secure:false,rewrite:path=>path.replace(/^\/avideo-local/,'')}}}
});
