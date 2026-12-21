import {navigateSite} from './site-navigation.mjs';
import {recoverArtwork} from './artwork.mjs';
import React,{useEffect,useState} from 'react';
import SiteHeader from './SiteHeader.jsx';
import MediaBoard from './MediaBoard.jsx';
import {platform} from './platform-client.mjs';
import {workspaceRoutes} from './site-routes.mjs';
import usePublishingRefresh from './usePublishingRefresh.js';
import './creator-landing.css';
export default function PublicPlaylist(){
 const id=Number(location.pathname.split('/')[2]),[list,setList]=useState(null),[error,setError]=useState(''),[selected,setSelected]=useState(null);
 const load=async()=>{try{const data=await platform('public-playlist',{query:{id}});setList(data);setError('');document.title=data.name+' | Divine Media'}catch(e){setList(null);setError(e.message)}};
 useEffect(()=>{load();const navigate=e=>{const route=workspaceRoutes[e.detail?.view];if(route)navigateSite(route)};addEventListener('divine:workspace',navigate);return()=>removeEventListener('divine:workspace',navigate)},[id]);usePublishingRefresh(load);
 return <div className="dm-creator-page"><SiteHeader/><main className="dm-creator-section" style={{paddingTop:110}}><p className="eyebrow">PUBLIC PLAYLIST / AVIDEO</p><h1>{list?.name||'Playlist'}</h1>{error?<p role="alert">{error}</p>:!list?<p role="status">Loading published playlist…</p>:<><p>{list.items.length} published titles · native playlist order</p><button className="dm-creator-more" onClick={load}>Refresh playlist</button><div className="dm-creator-grid">{list.items.map((item,i)=><button key={item.id} onClick={()=>setSelected(item)}><img src={item.img} alt="" loading="lazy" onError={e=>recoverArtwork(e,item)}/><small>{i+1} / {item.type}</small><strong>{item.title}</strong></button>)}</div>{!list.items.length&&<p>No publicly playable titles in this playlist yet.</p>}</>}</main>{selected&&<MediaBoard item={selected} onClose={()=>setSelected(null)}/>}</div>;
}
