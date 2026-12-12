import React,{useEffect,useRef,useState} from 'react';
import {Play,Pause,Headphones} from './GlassIcons.jsx';
import {recoverArtwork} from './artwork.mjs';
import './audio-presentation.css';

const styles=['sleeve','vinyl','orbit'];
function savedStyle(){try{const value=localStorage.getItem('divine:audio-style');return styles.includes(value)?value:'sleeve'}catch{return 'sleeve'}}

// Analyze a captured output stream, never reroute the playing element through Web Audio.
// Protected sources can refuse capture; their original playback stays untouched.
function Spectrum({media,sourceKey,enabled,onStatus}){
 const canvas=useRef(null);
 useEffect(()=>{
  const el=media.current,node=canvas.current;if(!el||!node||!enabled)return;
  let context,stream,source,analyser,frame=0,last=0,disposed=false;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const values=new Uint8Array(128),ctx=node.getContext('2d');
  const stop=()=>{cancelAnimationFrame(frame);frame=0;context?.suspend().catch(()=>{})};
  const draw=now=>{
   if(disposed||el.paused||el.ended||document.hidden||reduced.matches){stop();return}
   frame=requestAnimationFrame(draw);if(now-last<40)return;last=now;
   analyser.getByteFrequencyData(values);
   ctx.clearRect(0,0,600,600);ctx.lineCap='round';
   for(let i=0;i<64;i++){const angle=i/64*Math.PI*2-Math.PI/2,magnitude=values[Math.floor(i/64*values.length*.7)]/255,r=224,length=4+magnitude*62;ctx.strokeStyle=`rgba(164,221,255,${.3+magnitude*.7})`;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(300+Math.cos(angle)*r,300+Math.sin(angle)*r);ctx.lineTo(300+Math.cos(angle)*(r+length),300+Math.sin(angle)*(r+length));ctx.stroke()}
  };
  const start=async()=>{
   if(disposed||document.hidden||el.paused||reduced.matches)return;
   try{
    if(!analyser){const capture=el.captureStream||el.mozCaptureStream;if(!capture)throw Error();stream=capture.call(el);if(!stream.getAudioTracks().length)throw Error();context=new AudioContext();analyser=context.createAnalyser();analyser.fftSize=256;analyser.smoothingTimeConstant=.8;source=context.createMediaStreamSource(stream);source.connect(analyser)}
    await context.resume();if(disposed)return;onStatus('Live spectrum');if(!frame)frame=requestAnimationFrame(draw);
   }catch{source?.disconnect();stream?.getTracks().forEach(t=>t.stop());context?.close().catch(()=>{});context=null;analyser=null;onStatus('Artwork motion · spectrum unavailable for this source')}
  };
  const visibility=()=>{if(document.hidden)stop();else start()};
  el.addEventListener('playing',start);el.addEventListener('pause',stop);el.addEventListener('ended',stop);document.addEventListener('visibilitychange',visibility);reduced.addEventListener('change',visibility);start();
  return()=>{disposed=true;stop();el.removeEventListener('playing',start);el.removeEventListener('pause',stop);el.removeEventListener('ended',stop);document.removeEventListener('visibilitychange',visibility);reduced.removeEventListener('change',visibility);source?.disconnect();stream?.getTracks().forEach(t=>t.stop());context?.close().catch(()=>{})};
 },[media,sourceKey,enabled,onStatus]);
 return <canvas className="dm-audio-spectrum" ref={canvas} width="600" height="600" aria-hidden="true"/>;
}

export default function AudioPresentation({item,media,sourceKey,previewSeconds,children}){
 const [style,setStyle]=useState(savedStyle),[playing,setPlaying]=useState(false),[spectrum,setSpectrum]=useState(false),[status,setStatus]=useState('Artwork motion'),[error,setError]=useState('');
 useEffect(()=>{const el=media.current;if(!el)return;const sync=()=>setPlaying(!el.paused&&!el.ended);for(const name of ['play','pause','ended','emptied'])el.addEventListener(name,sync);sync();return()=>{for(const name of ['play','pause','ended','emptied'])el.removeEventListener(name,sync)}},[sourceKey,media]);
 useEffect(()=>{setSpectrum(false);setError('');setStatus('Artwork motion')},[sourceKey]);
 const choose=value=>{setStyle(value);try{localStorage.setItem('divine:audio-style',value)}catch{}};
 const toggle=async()=>{const el=media.current;if(!el)return;if(el.paused){try{await el.play();setError('')}catch{setError('Press Play in the audio controls to start.')}}else el.pause()};
 return <section className="dm-audio-presentation" data-look={style} data-playing={playing} aria-label="Audio player">
  <div className="dm-audio-style" role="group" aria-label="Audio appearance">{styles.map(value=><button key={value} aria-pressed={style===value} onClick={()=>choose(value)}>{value==='sleeve'?'Artwork':value==='vinyl'?'Vinyl':'Orbit'}</button>)}</div>
  <div className="dm-audio-scene">
   <div className="dm-audio-art" aria-hidden="true"><div className="dm-audio-disc"><div className="dm-audio-label">{item.img?<img src={item.img} alt="" onError={e=>recoverArtwork(e,item)}/>:<Headphones size={70}/>}</div></div><Spectrum media={media} sourceKey={sourceKey} enabled={style==='orbit'&&spectrum} onStatus={setStatus}/></div>
   <div className="dm-audio-info"><span className="dm-audio-kicker">DIVINE MEDIA / LISTEN</span><h2>{item.title}</h2>{item.creator&&<p className="dm-audio-artist">{item.creator}</p>}<span className="dm-audio-access">{previewSeconds?`${previewSeconds}-second preview`:'Audio collection'}</span><button className="dm-audio-play" onClick={toggle} aria-label={playing?'Pause audio':'Play audio'}>{playing?<Pause size={25} fill="currentColor"/>:<Play size={25} fill="currentColor"/>}<span>{playing?'Pause':'Press play'}</span></button>{style==='orbit'&&<div className="dm-audio-live"><button aria-pressed={spectrum} onClick={()=>{setSpectrum(v=>!v);setStatus('Artwork motion')}}>{spectrum?'Disable live spectrum':'Enable live spectrum'}</button><small role="status">{spectrum?status:'Artwork motion'}</small></div>}</div>
  </div><div className="dm-audio-transport">{children}</div>{error&&<p role="status">{error}</p>}
 </section>;
}
