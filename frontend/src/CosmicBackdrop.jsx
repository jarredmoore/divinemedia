import React,{useEffect,useRef} from 'react';
import './cosmic-backdrop.css';
function useCosmicParallax(){
 const background=useRef(null);
 useEffect(()=>{const el=background.current;if(!el)return;const media=matchMedia('(prefers-reduced-motion: reduce)'),connection=navigator.connection;let frame=0;
  const render=()=>{frame=0;const active=!media.matches&&!connection?.saveData&&!document.hidden;el.dataset.motion=active?'true':'false';el.style.setProperty('--pd-parallax',active?Math.min(32,Math.max(0,window.scrollY*.045))+'px':'0px')};
  const schedule=()=>{if(!frame&&!document.hidden&&!document.getElementById('root')?.hidden)frame=requestAnimationFrame(render)};
  const settings=()=>{if(frame){cancelAnimationFrame(frame);frame=0}render()};
  settings();addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);document.addEventListener('visibilitychange',settings);media.addEventListener('change',settings);connection?.addEventListener?.('change',settings);
  return()=>{cancelAnimationFrame(frame);removeEventListener('scroll',schedule);removeEventListener('resize',schedule);document.removeEventListener('visibilitychange',settings);media.removeEventListener('change',settings);connection?.removeEventListener?.('change',settings)};
 },[]);return background;
}
export default function CosmicBackdrop({src,className=''}){
 const root=useCosmicParallax();
 return <div className={'dm-cosmos '+className} ref={root} aria-hidden="true"><img src={src} alt="" width="1680" height="1050" fetchPriority="high"/><div className="dm-starfield"><div className="dm-stars dm-stars-distant"/><div className="dm-stars dm-stars-middle"/><div className="dm-stars dm-stars-near"/></div></div>;
}
