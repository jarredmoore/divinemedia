import React,{useEffect,useRef} from 'react';
import {createAudioScene} from './audio-scene-renderer.mjs';

export default function AudioVisualScene({media,sourceKey,mode,live,motion,intensity,previewSeconds,onStatus}){
 const canvas=useRef(null),settings=useRef({mode,intensity}),redraw=useRef(null);settings.current={mode,intensity};
 useEffect(()=>{
  const el=media.current,node=canvas.current;if(!el||!node)return;const host=node.parentElement;
  let renderer,context,stream,source,analyser,frame=0,last=0,disposed=false,starting=false,visible=true,energy=0;
  const values=new Uint8Array(128),pointer=[0,0],target=[0,0];
  const active=()=>!disposed&&visible&&!document.hidden&&motion&&!el.paused&&!el.ended;
  const stop=()=>{cancelAnimationFrame(frame);frame=0;node.dataset.running='false';context?.suspend().catch(()=>{});if(!disposed&&renderer)onStatus(motion?'Visual paused':'Still visual')};
  const releaseAudio=()=>{source?.disconnect();stream?.getTracks().forEach(t=>t.stop());context?.close().catch(()=>{});context=null;source=null;stream=null;analyser=null};
  const paint=()=>{
   if(!renderer||disposed)return;
   if(analyser)analyser.getByteFrequencyData(values);else values.fill(0);
   let sum=0;for(let i=0;i<48;i++)sum+=values[i];energy=energy*.8+sum/(48*255)*.2;
   for(let i=0;i<2;i++)pointer[i]+=(target[i]-pointer[i])*.06;
   const duration=previewSeconds||el.duration;
   renderer.draw({...settings.current,time:motion?el.currentTime:0,energy,values,pointer,reactive:!!analyser,progress:Number.isFinite(duration)&&duration>0?Math.min(1,el.currentTime/duration):0});
  };
  const draw=now=>{if(!active()){stop();return}frame=requestAnimationFrame(draw);if(now-last<40)return;last=now;paint()};
  const start=async()=>{
   if(!active()||starting||!renderer)return;starting=true;
   try{
    if(live&&!analyser){try{const capture=el.captureStream||el.mozCaptureStream;if(!capture)throw Error();stream=capture.call(el);if(!stream.getAudioTracks().length)throw Error();context=new AudioContext();analyser=context.createAnalyser();analyser.fftSize=256;analyser.smoothingTimeConstant=.8;source=context.createMediaStreamSource(stream);source.connect(analyser)}catch{releaseAudio();if(!disposed)onStatus('Motion visual · live analysis unavailable')}}
    if(context)await context.resume();
    if(!active())return;
    if(analyser)onStatus('Live audio');else if(!live)onStatus('Motion visual');
    if(renderer&&!frame){node.dataset.running='true';frame=requestAnimationFrame(draw)}
   }catch{releaseAudio();if(!disposed)onStatus('Motion visual · live analysis unavailable');if(active()&&renderer&&!frame){node.dataset.running='true';frame=requestAnimationFrame(draw)}}finally{starting=false}
  };
  const resize=()=>{if(!renderer||disposed)return;const r=node.getBoundingClientRect(),ratio=Math.min(devicePixelRatio||1,1.5);renderer.resize(Math.max(1,Math.round(r.width*ratio)),Math.max(1,Math.round(r.height*ratio)));paint()};
  const init=()=>{try{renderer=createAudioScene(node);node.dataset.renderer='webgl';resize();start()}catch{node.dataset.renderer='unavailable';onStatus('Artwork view · visual effects unavailable')}};
  const visibility=()=>{if(active())start();else stop()};
  const pointerMove=e=>{const r=node.getBoundingClientRect();target[0]=(e.clientX-r.left)/Math.max(1,r.width)-.5;target[1]=.5-(e.clientY-r.top)/Math.max(1,r.height)};
  const pointerLeave=()=>{target[0]=target[1]=0};
  const lost=e=>{e.preventDefault();stop();renderer=null;onStatus('Artwork view · visual effects unavailable')};
  const restored=()=>{if(!disposed)init()};
  const box=node.getBoundingClientRect();visible=box.bottom>0&&box.top<innerHeight;
  onStatus(motion?'Motion visual':'Still visual');node.dataset.running='false';init();redraw.current=paint;
  const resizeObserver=new ResizeObserver(resize);resizeObserver.observe(node);
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;visibility()});observer.observe(node);
  for(const event of ['playing','play'])el.addEventListener(event,start);
  for(const event of ['pause','ended','emptied'])el.addEventListener(event,stop);
  el.addEventListener('seeked',paint);document.addEventListener('visibilitychange',visibility);host.addEventListener('pointermove',pointerMove);host.addEventListener('pointerleave',pointerLeave);node.addEventListener('webglcontextlost',lost);node.addEventListener('webglcontextrestored',restored);
  return()=>{disposed=true;redraw.current=null;stop();releaseAudio();renderer?.dispose();resizeObserver.disconnect();observer.disconnect();for(const event of ['playing','play'])el.removeEventListener(event,start);for(const event of ['pause','ended','emptied'])el.removeEventListener(event,stop);el.removeEventListener('seeked',paint);document.removeEventListener('visibilitychange',visibility);host.removeEventListener('pointermove',pointerMove);host.removeEventListener('pointerleave',pointerLeave);node.removeEventListener('webglcontextlost',lost);node.removeEventListener('webglcontextrestored',restored)};
 },[media,sourceKey,live,motion,previewSeconds,onStatus]);
 useEffect(()=>{redraw.current?.()},[mode,intensity]);
 return <canvas ref={canvas} className="dm-future-canvas" aria-hidden="true"/>;
}

export function AudioCityBackdrop({media,sourceKey,enabled,motion}){
 const video=useRef(null);
 useEffect(()=>{
  const bg=video.current,el=media.current;if(!bg||!el)return;let disposed=false,visible=true;
  const pause=()=>bg.pause();
  const sync=()=>{if(disposed||!enabled||!motion||el.paused||el.ended||document.hidden||!visible){pause();return}if(!bg.getAttribute('src'))bg.src='/audio-scenes/st-louis-city-spin.'+(bg.canPlayType('video/webm')?'webm':'mp4');bg.muted=true;bg.play().catch(()=>{})};
  const observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()});observer.observe(bg);
  for(const event of ['playing','play','pause','ended'])el.addEventListener(event,sync);document.addEventListener('visibilitychange',sync);sync();
  return()=>{disposed=true;pause();bg.removeAttribute('src');bg.load();observer.disconnect();for(const event of ['playing','play','pause','ended'])el.removeEventListener(event,sync);document.removeEventListener('visibilitychange',sync)};
 },[media,sourceKey,enabled,motion]);
 return <div className="dm-audio-city" aria-hidden="true"><video ref={video} muted loop playsInline preload="none" tabIndex={-1} poster="/audio-scenes/st-louis-city-spin-poster.jpg"/><div/></div>;
}
