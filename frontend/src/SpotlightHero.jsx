import React,{useEffect,useState} from 'react';
import {ArrowLeft,ArrowRight,Play,Pause,Share2} from './GlassIcons.jsx';
import {spotlightItems} from './spotlight.mjs';
import {recoverArtwork} from './artwork.mjs';
import './spotlight-hero.css';
export default function SpotlightHero({items,onOpen,suspended=false}){
 const slides=spotlightItems(items),[index,setIndex]=useState(0),[paused,setPaused]=useState(false),[held,setHeld]=useState(false),[hidden,setHidden]=useState(document.hidden),[reduced,setReduced]=useState(true),[notice,setNotice]=useState(''),[workspaceOpen,setWorkspaceOpen]=useState(false);
 useEffect(()=>{const update=e=>setWorkspaceOpen(e.detail===true);window.addEventListener('divine:workspace-visibility',update);return()=>window.removeEventListener('divine:workspace-visibility',update)},[]);
 useEffect(()=>{const m=matchMedia('(prefers-reduced-motion: reduce)');const update=()=>setReduced(m.matches||Boolean(navigator.connection?.saveData));const visibility=()=>setHidden(document.hidden);update();m.addEventListener('change',update);document.addEventListener('visibilitychange',visibility);return()=>{m.removeEventListener('change',update);document.removeEventListener('visibilitychange',visibility)}},[]);
 const current=slides[index%Math.max(1,slides.length)];
 useEffect(()=>{if(paused||held||hidden||reduced||suspended||workspaceOpen||slides.length<2)return;const t=setInterval(()=>setIndex(i=>(i+1)%slides.length),9000);return()=>clearInterval(t)},[paused,held,hidden,reduced,suspended,workspaceOpen,slides.length]);
 const move=delta=>{setPaused(true);setNotice('');setIndex(i=>(i+delta+slides.length)%slides.length)};
 const share=async()=>{const url=current?.avideoId?location.origin+'/watch/'+current.avideoId:location.origin+'/';try{if(navigator.share)await navigator.share({title:current.title,url});else{await navigator.clipboard.writeText(url);setNotice('Link copied.')}}catch{setNotice('Use this page’s share link from the player.')}};
 return <section className="dm-spotlight-hero" aria-label="Featured Spotlight" aria-roledescription="carousel" onMouseEnter={()=>setHeld(true)} onMouseLeave={()=>setHeld(false)} onFocusCapture={()=>setHeld(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setHeld(false)}}>
 {current&&<img key={current.img} className="dm-spotlight-image" src={current.img} alt="" fetchPriority="high" onError={e=>recoverArtwork(e,current)}/>}
 <div className="dm-spotlight-shade"/>
 <div className="dm-spotlight-copy"><span className="eyebrow">DIVINE MEDIA / SPOTLIGHT</span><h1>{current?.title||'Music. Artists. Culture.'}</h1><p>{current?[current.creator,current.tag].filter(Boolean).join(' · '):'Discover original voices and creative culture.'}</p>{current&&<div className="hero-actions"><button className="primary" onClick={()=>onOpen(current)}><Play size={19} fill="currentColor"/>{current.type==='Listen'?'Listen now':'Watch now'}</button><button className="secondary" onClick={share}><Share2 size={18}/>Share</button></div>}{notice&&<p role="status">{notice}</p>}</div>
 {slides.length>1&&<div className="dm-spotlight-controls"><button aria-label="Previous Spotlight" onClick={()=>move(-1)}><ArrowLeft size={20}/></button><span aria-live={paused?'polite':'off'}>{index%slides.length+1} / {slides.length}</span><button aria-label="Next Spotlight" onClick={()=>move(1)}><ArrowRight size={20}/></button><button aria-label={paused?'Resume Spotlight rotation':'Pause Spotlight rotation'} onClick={()=>setPaused(v=>!v)}>{paused?<Play size={18}/>:<Pause size={18}/>}</button></div>}
 </section>
}
