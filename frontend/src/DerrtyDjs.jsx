import React,{useEffect} from 'react';
import {ArrowLeft,ArrowUpRight,Play} from './GlassIcons.jsx';
import './st-lunatics.css';
export default function DerrtyDjs(){
 useEffect(()=>{document.title='Derrty DJs · Divine Media'},[]);
 return <div className='sl-channel dd-channel'><header className='dd-header'><a href='/'><img src='/icons/divine-logo.svg' alt='Divine Media'/></a><a href='/?tab=Creators'><ArrowLeft size={16}/>Creators</a></header><main><section className='dd-intro'><span className='sl-kicker'>DERRTY ENTERTAINMENT / DJ COLLECTIVE</span><h1>DERRTY<br/>DJs.</h1><p>We run these streets. The Midwest network, behind the decks.</p></section><section className='sl-artwork'><h2>The original roster.</h2><p>Original archive artwork. Names reflect the poster at the time; individual creator accounts and current affiliations are not implied.</p><figure><img src='/channels/derrty-djs/roster.webp' alt='Original Derrty DJs roster poster: We run these streets. Taking over the Midwest.' loading='lazy'/></figure></section><section><h2>Mixes &amp; drops.</h2><p>Derrty DJs mixes and creator rooms will appear here as their media is reviewed.</p></section></main><footer>DIVINE MEDIA / MUSIC. ARTISTS. CULTURE.</footer></div>
}
