const key='divine:google-flow';
export function googleStart(result,storage=sessionStorage){
 if(!/^[a-f0-9]{64}$/.test(result.state||''))throw Error('Google sign-in could not start.');
 const url=new URL(result.url);if(url.origin!=='https://media.divinemedia.us'||url.username||url.password||url.hash||url.searchParams.size!==1||url.pathname!=='/divine-api/google-entry.php'||!/^[a-f0-9]{64}$/.test(url.searchParams.get('ticket')||''))throw Error('Google sign-in returned an invalid destination.');
 storage.setItem(key,result.state);return url.href;
}
export function googleReturn(location,storage=sessionStorage){
 if(['facebook','linkedin'].includes(new URL(location).searchParams.get('oauth_provider')))return null;
 const url=new URL(location),code=url.searchParams.get('oauth_code'),state=url.searchParams.get('oauth_state'),error=url.searchParams.get('oauth_error');
 if(!code&&!error)return null;
 const expected=storage.getItem(key);storage.removeItem(key);for(const field of ['oauth_code','oauth_state','oauth_error'])url.searchParams.delete(field);
 const clean=url.pathname+url.search+url.hash;
 if(!expected||state!==expected||!/^[a-f0-9]{64}$/.test(state||''))return {clean,error:'Google sign-in did not start in this browser tab. Start again.'};
 if(error)return {clean,error:'Google sign-in was cancelled or could not finish. Your existing account is unchanged.'};
 if(!/^[a-f0-9]{64}$/.test(code||''))return {clean,error:'The Google sign-in response is invalid. Start again.'};
 return {clean,code,state};
}
