import './creator-profile.css';
import {publicText,socialProfileFields} from './public-profile.mjs';
import React,{useEffect,useState} from 'react';
import ProfileImageUpload from './ProfileImageUpload.jsx';
import {usePlatform} from './PlatformContext.jsx';
export function CreatorProfileFields({user}){
 const p=user.publicProfile||{}, {refresh}=usePlatform();
 const [images,setImages]=useState({photoURL:p.photoURL||'',backgroundURL:p.backgroundURL||''}),[changed,setChanged]=useState({});
 useEffect(()=>{setImages({photoURL:p.photoURL||'',backgroundURL:p.backgroundURL||''})},[p.photoURL,p.backgroundURL]);
 const [socials,setSocials]=useState(p.socialLinks||{}),[socialChanged,setSocialChanged]=useState({});
 useEffect(()=>{if(!Object.values(socialChanged).some(Boolean))setSocials(p.socialLinks||{})},[p.socialLinks]);
 const saved=async result=>{setImages(old=>({...old,[result.field]:result.url}));setChanged(old=>({...old,[result.field]:false}));await refresh();window.dispatchEvent(new Event('divine:profile-updated'))};
 return <fieldset className="dm-profile-fields"><legend>Public creator profile</legend><p>These details appear on your native creator channel. Your sign-in and private account information stay separate.</p>
 <label>Display name<input name="name" defaultValue={p.name||user.name} required maxLength={100}/></label>
 <label>Channel handle<input value={p.channelName||''} readOnly/></label>
 {p.channelName&&<a href={'/channel/'+encodeURIComponent(p.channelName)}>View creator channel</a>}
 <label>Biography<textarea name="about" rows={6} defaultValue={publicText(p.about)} maxLength={4000}/></label>
 <div className="dm-profile-upload-grid"><ProfileImageUpload kind="avatar" url={images.photoURL} onSaved={saved}/><ProfileImageUpload kind="cover" url={images.backgroundURL} onSaved={saved}/></div>
 <details><summary>Use an existing image URL</summary>{[['photoURL','Avatar image URL'],['backgroundURL','Banner image URL']].map(([name,label])=><label key={name}>{label}<input type="url" name={changed[name]?name:undefined} value={images[name]} onChange={e=>{setImages(old=>({...old,[name]:e.target.value}));setChanged(old=>({...old,[name]:true}))}} maxLength={1000} placeholder="https://"/></label>)}</details>
 <details><summary>Social & website links</summary><div className="dm-profile-upload-grid">{Object.entries(socialProfileFields).map(([key,label])=><label key={key}>{label}<input type="url" name={socialChanged[key]?'social_'+key:undefined} value={socials[key]||''} placeholder="https://" maxLength={1000} onChange={e=>{setSocials(old=>({...old,[key]:e.target.value}));setSocialChanged(old=>({...old,[key]:true}))}}/></label>)}</div></details>
 <label>Support or website link<input type="url" name="donationLink" defaultValue={p.donationLink||''} maxLength={1000}/></label>
 <small>Use public HTTPS display images and links. Keep private originals and temporary download links out of your public profile.</small></fieldset>
}
export function PublicCreatorProfile({profile:p}){
 return <section className="dm-public-profile" aria-label="Creator profile">
 {p.backgroundURL&&<img className="dm-profile-banner" src={p.backgroundURL} alt=""/>}
 <div>{p.photoURL&&<img className="dm-profile-avatar" src={p.photoURL} alt=""/>}<h2>{p.name||p.channelName}</h2><p>@{p.channelName}</p><div className="dm-profile-bio">{publicText(p.about).split('\n').map((line,i)=>{const parts=line.split(/(https:\/\/[^\s]+)/g);return <p key={i}>{parts.map((part,j)=>part.startsWith('https://')?<a key={j} href={part} target="_blank" rel="noopener noreferrer">{part}</a>:part)}</p>})}</div>
 <div className="dm-creator-links">{Object.entries(p.socialLinks||{}).map(([key,url])=><a key={key} href={url} target="_blank" rel="noopener noreferrer">{socialProfileFields[key]||key}</a>)}</div>{p.donationLink&&<a href={p.donationLink} target="_blank" rel="noopener noreferrer">Website / support ↗</a>}</div></section>
}
