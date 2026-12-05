import React,{useEffect,useRef,useState} from 'react';
import UnifiedPlayer from './UnifiedPlayer.jsx';
import {MediaActions} from './NativeActions.jsx';
import PagedItems from './PagedItems.jsx';
import {X,Play} from './GlassIcons.jsx';
import {recoverArtwork} from './artwork.mjs';
export function ChannelMediaDialog({item,onClose}){
 const dialog=useRef(null);
 useEffect(()=>{const d=dialog.current;if(item&&!d.open)d.showModal();if(!item&&d.open)d.close();return()=>{if(d.open)d.close()}},[item]);
 return <dialog ref={dialog} className="dm-channel-media-dialog" aria-label={item?.title||'Media viewer'} onCancel={e=>{e.preventDefault();onClose()}} onClick={e=>{if(e.target===e.currentTarget)onClose()}}>{item&&<><button className="dm-channel-media-close" aria-label="Close media" onClick={onClose}><X size={20}/></button><UnifiedPlayer item={item}/><div className="dm-channel-media-details"><h2>{item.title}</h2><p>{item.creator}</p><MediaActions item={item}/></div></>}</dialog>
}
export default function ChannelMedia({items,onOpen}){
 const[kind,setKind]=useState('all');
 if(!items.length)return null;
 const visible=items.filter(i=>kind==='all'||(kind==='image'?i.mediaKind==='image':i.mediaKind!=='image'));
 return <section className="pd-library dm-channel-media" id="channel-media" aria-label="Channel videos and artwork"><p className="pd-eyebrow">FROM THIS PLAYLIST</p><h2>Videos & artwork.</h2><div className="pd-kind-filters" role="group" aria-label="Media types">{[['all','All media'],['video','Videos'],['image','Artwork']].map(([value,label])=><button key={value} aria-pressed={kind===value} onClick={()=>setKind(value)}>{label}</button>)}</div><div className="dm-channel-media-grid"><PagedItems items={visible} label="channel media">{i=><button className="dm-channel-media-tile" key={i.id} onClick={()=>onOpen(i)}><img src={i.img||i.image||'/placeholder.svg'} alt="" loading="lazy" onError={e=>recoverArtwork(e,i)}/><strong>{i.title}</strong><small>{i.mediaKind==='image'?'View artwork':<><Play size={14}/> Watch video</>}</small></button>}</PagedItems></div></section>
}
