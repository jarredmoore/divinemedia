import React,{useState} from 'react';
import {usePlatform} from './PlatformContext.jsx';
import {platform} from './platform-client.mjs';
import {googleStart} from './google-auth.mjs';
const providers=[['Google','G','cyan'],['Apple','A','blue'],['Facebook','f','purple'],['LinkedIn','in','blue'],['X / Twitter','X','pink'],['WordPress','W','green'],['Yahoo','Y!','purple']];
export default function SocialSignIn({account=false}){
 const {session}=usePlatform(),[busy,setBusy]=useState(false),[error,setError]=useState(''),ready=session?.googleReady===true;
 const start=async()=>{setBusy(true);setError('');try{const result=await platform('google-start',{method:'POST'});location.assign(googleStart(result))}catch(e){setError(e.message);setBusy(false)}};
 return <section className="dm-social-signin" aria-label="Social sign-in options"><h2>{account?'Sign-in options':'Social sign-in'}</h2><p>{ready?(account?'Connect Google to this signed-in account. Your password sign-in stays available.':'Continue with Google, or use your Divine Media username and password below.'):'Use your Divine Media username and password. Social sign-in is awaiting configuration.'}</p><div className="dm-social-signin-grid">{providers.map(([name,mark,tone])=>{const enabled=name==='Google'&&ready,label=name==='Google'&&ready?(account?'Connect Google':'Continue with Google'):name+' sign-in — not active yet';return <button key={name} type="button" disabled={!enabled||busy} aria-label={label} onClick={enabled?start:undefined}><span className={'dm-provider-mark '+tone} aria-hidden="true">{mark}</span><span><strong>{name}</strong><small>{enabled?(busy?'Opening Google…':account?'Connect to this account':'Continue with Google'):'Not active yet'}</small></span></button>})}</div>{error&&<p role="alert">{error}</p>}</section>;
}
