import React,{useEffect,useRef,useState} from 'react';
import {ArrowLeft,ArrowRight,Play,Pause,Share2} from './GlassIcons.jsx';
import {spotlightItems,spotlightVideo,spotlightStart} from './spotlight.mjs';
import {recoverArtwork} from './artwork.mjs';
import './spotlight-hero.css';
function BackgroundVideo({src,poster,active,startTime=0}){
 const playbackSrc=new URL(src);if(startTime)playbackSrc.hash='t='+startTime;
 const seekStart=e=>{const el=e.currentTarget;if(startTime&&Number.isFinite(el.duration)&&el.duration>startTime&&el.currentTime<startTime-.1)el.currentTime=startTime};
 const video=useRef(null),[ready,setReady]=useState(false),[failed,setFailed]=useState(false);
 useEffect(()=>{setFailed(false);setReady(false)},[src]);
 useEffect(()=>{const el=video.current;if(!el||failed)return;el.defaultMuted=true;el.muted=true;if(active)el.play().catch(()=>setReady(false));else el.pause();return()=>el.pause()},[src,active,failed]);
 if(failed)return null;
 return <video key={src} ref={video} className={'dm-spotlight-video'+(ready?' is-ready':'')} src={playbackSrc.href} onLoadedMetadata={seekStart} onTimeUpdate={seekStart} poster={poster} muted autoPlay={active} loop playsInline preload="metadata" crossOrigin="use-credentials" aria-hidden="true" tabIndex={-1} disablePictureInPicture onPlaying={()=>setReady(true)} onError={()=>{setFailed(true);setReady(false)}}/>;
}
export default function SpotlightHero({items,onOpen,suspended=false}){
 const root=useRef(null),slides=spotlightItems(items),[index,setIndex]=useState(0),[paused,setPaused]=useState(false),[manual,setManual]=useState(false),[held,setHeld]=useState(false),[hidden,setHidden]=useState(document.hidden),[visible,setVisible]=useState(true),[reduced,setReduced]=useState(true),[notice,setNotice]=useState(''),[workspaceOpen,setWorkspaceOpen]=useState(false);
 useEffect(()=>{const update=e=>setWorkspaceOpen(e.detail===true);window.addEventListener('divine:workspace-visibility',update);return()=>window.removeEventListener('divine:workspace-visibility',update)},[]);
 useEffect(()=>{const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting));observer.observe(root.current);return()=>observer.disconnect()},[]);
 useEffect(()=>{const m=matchMedia('(prefers-reduced-motion: reduce)'),connection=navigator.connection;const update=()=>setReduced(m.matches||Boolean(connection?.saveData));const visibility=()=>setHidden(document.hidden);update();m.addEventListener('change',update);connection?.addEventListener?.('change',update);document.addEventListener('visibilitychange',visibility);return()=>{m.removeEventListener('change',update);connection?.removeEventListener?.('change',update);document.removeEventListener('visibilitychange',visibility)}},[]);
 const current=slides[index%Math.max(1,slides.length)],video=spotlightVideo(current),active=!paused&&!hidden&&!reduced&&!suspended&&!workspaceOpen&&visible;
 useEffect(()=>{if(!active||manual||held||slides.length<2)return;const t=setInterval(()=>setIndex(i=>(i+1)%slides.length),14000);return()=>clearInterval(t)},[active,manual,held,slides.length]);
 const move=delta=>{setManual(true);setNotice('');setIndex(i=>(i+delta+slides.length)%slides.length)};
 const share=async()=>{const url=current?.avideoId?location.origin+'/watch/'+current.avideoId:location.origin+'/';try{if(navigator.share)await navigator.share({title:current.title,url});else{await navigator.clipboard.writeText(url);setNotice('Link copied.')}}catch{setNotice('Use this page’s share link from the player.')}};
 return <section ref={root} className="dm-spotlight-hero" data-motion={active?'on':'off'} aria-label="Featured Spotlight" aria-roledescription="carousel" onMouseEnter={()=>setHeld(true)} onMouseLeave={()=>setHeld(false)} onFocusCapture={()=>setHeld(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setHeld(false)}}>
 {current&&<img key={current.avideoId||current.img} className="dm-spotlight-image" src={current.img} alt="" fetchPriority="high" onError={e=>recoverArtwork(e,current)}/>}
 {video&&!reduced&&visible&&!hidden&&!suspended&&!workspaceOpen&&<BackgroundVideo key={video} src={video} poster={current.img} active={active} startTime={spotlightStart(current)}/>}
 <div className="dm-spotlight-shade"/>
 <div className="dm-spotlight-copy"><span className="eyebrow">DIVINE MEDIA / SPOTLIGHT</span><h1>{current?.title||'Music. Artists. Culture.'}</h1><p>{current?[current.creator,current.tag].filter(Boolean).join(' · '):'Discover original voices and creative culture.'}</p>{current&&<div className="hero-actions"><button className="primary" onClick={()=>onOpen(current)}><Play size={19} fill="currentColor"/>{current.type==='Listen'?'Listen now':'Watch now'}</button><button className="secondary" onClick={share}><Share2 size={18}/>Share</button></div>}{notice&&<p role="status">{notice}</p>}</div>
 {slides.length>0&&<div className="dm-spotlight-controls">{slides.length>1&&<><button aria-label="Previous Spotlight" onClick={()=>move(-1)}><ArrowLeft size={20}/></button><span aria-live={manual?'polite':'off'}>{index%slides.length+1} / {slides.length}</span><button aria-label="Next Spotlight" onClick={()=>move(1)}><ArrowRight size={20}/></button></>}{!reduced&&<button aria-label={paused?'Resume Spotlight motion':'Pause Spotlight motion'} onClick={()=>{setPaused(v=>!v);setManual(false)}}>{paused?<Play size={18}/>:<Pause size={18}/>}</button>}</div>}
 </section>
}
