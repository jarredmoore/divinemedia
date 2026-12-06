import React,{useEffect,useState} from 'react';
import {platform} from './platform-client.mjs';
export default function HomepageSettings({run,busy}){
 const[items,setItems]=useState([]),[error,setError]=useState(''),[loading,setLoading]=useState(true),[search,setSearch]=useState('');
 const load=async()=>{try{const d=await platform('homepage');setItems(d.items||[]);setError('')}catch(e){setError(e.message)}finally{setLoading(false)}};
 useEffect(()=>{load()},[]);
 const change=(item,kind,enabled)=>run(async()=>{await platform('homepage',{method:'POST',data:{id:item.id,kind,enabled}});setItems(old=>old.map(i=>i.id===item.id?{...i,[kind]:enabled}:i));window.dispatchEvent(new Event('divine:homepage-updated'))});
 return <section><p>Select public titles for the homepage Spotlight. Channel featured prioritizes titles on their native creator channel. These use AVideo’s existing Featured settings; removing a feature keeps the title in its catalog.</p><label>Find a title<input type="search" value={search} onChange={e=>setSearch(e.target.value)}/></label>{loading&&<p role="status">Loading homepage options…</p>}{error&&<p role="alert">{error}</p>}{items.filter(i=>i.title.toLowerCase().includes(search.toLowerCase())).map(i=><article className="dm-workspace-row" key={i.id}><h3>{i.title}</h3><small>{i.kind} · #{i.id}</small><label className="dm-studio-check"><input type="checkbox" checked={i.featured} disabled={busy} onChange={e=>change(i,'featured',e.target.checked)}/>Spotlight — AVideo Featured</label><label className="dm-studio-check"><input type="checkbox" checked={i.channelFeatured} disabled={busy} onChange={e=>change(i,'channelFeatured',e.target.checked)}/>Channel featured</label></article>)}</section>;
}
