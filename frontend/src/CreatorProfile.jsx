import {publicText} from './public-profile.mjs';
import React from 'react';
export function CreatorProfileFields({user}){
 const p=user.publicProfile||{};
 return <fieldset className="dm-profile-fields"><legend>Public creator profile</legend><p>These details appear on your native creator channel. Your sign-in and private account information stay separate.</p>
 <label>Display name<input name="name" defaultValue={p.name||user.name} required maxLength={100}/></label>
 <label>Channel handle<input value={p.channelName||''} readOnly/></label>
 {p.channelName&&<a href={'/channel/'+encodeURIComponent(p.channelName)}>View creator channel</a>}
 <label>Biography<textarea name="about" rows={6} defaultValue={p.about||''} maxLength={4000}/></label>
 {[['photoURL','Avatar image URL'],['backgroundURL','Banner image URL'],['donationLink','Support or website link']].map(([name,label])=><label key={name}>{label}<input type="url" name={name} defaultValue={p[name]||''} maxLength={1000} placeholder="https://"/></label>)}
 <small>Use public HTTPS display images and links. Keep private originals and temporary download links out of your public profile.</small></fieldset>
}
export function PublicCreatorProfile({profile:p}){
 return <section className="dm-public-profile" aria-label="Creator profile">
 {p.backgroundURL&&<img className="dm-profile-banner" src={p.backgroundURL} alt=""/>}
 <div>{p.photoURL&&<img className="dm-profile-avatar" src={p.photoURL} alt=""/>}<h2>{p.name||p.channelName}</h2><p>@{p.channelName}</p><div className="dm-profile-bio">{publicText(p.about).split('\n').map((line,i)=>{const parts=line.split(/(https:\/\/[^\s]+)/g);return <p key={i}>{parts.map((part,j)=>part.startsWith('https://')?<a key={j} href={part} target="_blank" rel="noopener noreferrer">{part}</a>:part)}</p>})}</div>
 {p.donationLink&&<a href={p.donationLink} target="_blank" rel="noopener noreferrer">Website / support ↗</a>}</div></section>
}
