import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import {artistSocialHtml} from './build/artist-social.mjs';
// Local development only. The proxy never ships in the production bundle.
export default defineConfig({
 plugins:[react(),{name:'murphy-social-html',enforce:'post',generateBundle(_,bundle){const index=bundle['index.html'];if(!index||typeof index.source!=='string')this.error('Built HTML is missing');this.emitFile({type:'asset',fileName:'artists/murphy-lee/index.html',source:artistSocialHtml(index.source)})}}],base:'/',
 server:{proxy:{'/avideo-local':{target:'https://localhost',changeOrigin:true,secure:false,rewrite:path=>path.replace(/^\/avideo-local/,'')}}}
});
