import {linkedinStart} from './linkedin-auth.mjs';
import {facebookStart} from './facebook-auth.mjs';
import React,{useState} from 'react';
import {usePlatform} from './PlatformContext.jsx';
import {platform} from './platform-client.mjs';
import {googleStart} from './google-auth.mjs';
const providers=[['Google','G','cyan'],['Apple','A','blue'],['Facebook','f','purple'],['LinkedIn','in','blue'],['X / Twitter','X','pink'],['WordPress','W','green'],['Yahoo','Y!','purple']];
export default function SocialSignIn({account=false}){
 const {session}=usePlatform(),[busy,setBusy]=useState(false),[error,setError]=useState(''),ready=session?.googleReady===true||session?.facebookReady===true||session?.linkedinReady===true;
 const signIns={Google:{action:'google',start:googleStart,ready:session?.googleReady===true},Facebook:{action:'facebook',start:facebookStart,ready:session?.facebookReady===true},LinkedIn:{action:'linkedin',start:linkedinStart,ready:session?.linkedinReady===true}};
 const start=async name=>{setBusy(true);setError('');try{const selected=signIns[name],result=await platform(selected.action+'-start',{method:'POST'});location.assign(selected.start(result))}catch(e){setError(e.message);setBusy(false)}};
 return <section className="dm-social-signin" aria-label="Social sign-in options"><h2>{account?'Sign-in options':'Social sign-in'}</h2><p>{ready?(account?'Connect a sign-in option to this account. Your password sign-in stays available.':'Choose a sign-in option, or use your Divine Media username and password below.'):'Use your Divine Media username and password. Social sign-in is awaiting configuration.'}</p><div className="dm-social-signin-grid">{providers.map(([name,mark,tone])=>{const enabled=signIns[name]?.ready===true,label=enabled?(account?'Connect '+name:'Continue with '+name):name+' sign-in — not active yet';return <button key={name} type="button" disabled={!enabled||busy} aria-label={label} onClick={enabled?()=>start(name):undefined}><span className={'dm-provider-mark '+tone} aria-hidden="true">{mark}</span><span><strong>{name}</strong><small>{enabled?(busy?'Opening sign-in…':account?'Connect to this account':'Continue with '+name):'Not active yet'}</small></span></button>})}</div>{error&&<p role="alert">{error}</p>}</section>;
}
