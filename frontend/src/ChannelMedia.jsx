import MediaBoard from './MediaBoard.jsx';
import React,{useEffect,useRef,useState} from 'react';
import UnifiedPlayer from './UnifiedPlayer.jsx';
import {MediaActions} from './NativeActions.jsx';
import PagedItems from './PagedItems.jsx';
import {X,Play} from './GlassIcons.jsx';
import {recoverArtwork} from './artwork.mjs';
export function ChannelMediaDialog({item,onClose}){return item?<MediaBoard item={item} onClose={onClose}/>:null;}
export default function ChannelMedia({items,onOpen}){
 const[kind,setKind]=useState('all');
 if(!items.length)return null;
 const visible=items.filter(i=>kind==='all'||(kind==='image'?i.mediaKind==='image':i.mediaKind!=='image'));
 return <section className="pd-library dm-channel-media" id="channel-media" aria-label="Channel videos and artwork"><p className="pd-eyebrow">FROM THIS PLAYLIST</p><h2>Videos & artwork.</h2><div className="pd-kind-filters" role="group" aria-label="Media types">{[['all','All media'],['video','Videos'],['image','Artwork']].map(([value,label])=><button key={value} aria-pressed={kind===value} onClick={()=>setKind(value)}>{label}</button>)}</div><div className="dm-channel-media-grid"><PagedItems items={visible} label="channel media">{i=><button className="dm-channel-media-tile" key={i.id} onClick={()=>onOpen(i)}><img src={i.img||i.image||'/placeholder.svg'} alt="" loading="lazy" onError={e=>recoverArtwork(e,i)}/><strong>{i.title}</strong><small>{i.mediaKind==='image'?'View artwork':<><Play size={14}/> Watch video</>}</small></button>}</PagedItems></div></section>
}
