// Credits describe participation, never ownership or access rights.
export const creditRoles=Object.freeze(['artist','performer','composer','lyricist','producer','director','photographer','cinematographer','editor','designer','crew','organization','other']);
export function normalizeCredits(credits=[]){
 if(!Array.isArray(credits)||credits.length>100)throw new TypeError('Use up to 100 credits.');
 const seen=new Set();return credits.map(c=>{
  if(!c||typeof c!=='object'||!creditRoles.includes(c.role))throw new TypeError('Choose a credit role.');
  const creatorId=typeof c.creatorId==='string'?c.creatorId.trim():'',name=typeof c.name==='string'?c.name.trim():'';
  if(!/^[a-zA-Z0-9_-]{1,100}$/.test(creatorId)||!name||name.length>140)throw new TypeError('A stable creator reference and display name are required.');
  const key=creatorId+':'+c.role;if(seen.has(key))throw new TypeError('Duplicate credit.');seen.add(key);
  return {creatorId,name,role:c.role,roleLabel:String(c.roleLabel||'').trim().slice(0,100),verification:c.verification==='confirmed'?'confirmed':'unverified',showPublicly:c.showPublicly===true};
 });
}
