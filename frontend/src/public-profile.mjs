// Display legacy encoded profile/article text as text, never as executable HTML.
export function publicText(value=''){
 let text=String(value);const named={amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:' '};
 for(let i=0;i<3;i++)text=text.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos|nbsp);/gi,(_,key)=>{if(key[0]!=='#')return named[key.toLowerCase()];const n=parseInt(key.slice(key[1].toLowerCase()==='x'?2:1),key[1].toLowerCase()==='x'?16:10);return n>0&&n<=0x10ffff?String.fromCodePoint(n):''});
 return text.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,'').replace(/<\/?(?:p|div|h[1-6]|li|br)\b[^>]*>/gi,'\n').replace(/<[^>]*>/g,'').replace(/\n{3,}/g,'\n\n').trim();
}
export function publicLinks(text){return [...new Set((publicText(text).match(/https:\/\/[^\s<>"']+/g)||[]).map(url=>url.replace(/[.,;)]+$/,'')))].filter(value=>{try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password&&!/(?:token|password|signature|secret|code|key)=/i.test(u.search)}catch{return false}}).map(href=>({href,name:new URL(href).hostname.replace(/^www\./,'')}));}
export const divineCreator={slug:'divinecreative',href:'/creators/divinecreative',name:'DivineCreative',byline:'Jarred Moore · Creative director · Divine Creative Group',portrait:'/channels/divinecreative/dcg-logo.png',brandLogo:true,nativeUserId:1,nativeChannel:'DivineCreativeGroup',description:'Creative direction, design, production and technology. Original projects and stories from Jarred Moore and Divine Creative Group.'};

export const socialProfileFields={website:'Website',facebook:'Facebook',youtube:'YouTube',instagram:'Instagram',linkedin:'LinkedIn',tiktok:'TikTok',twitter:'X / Twitter',whatsapp:'WhatsApp',threads:'Threads',vimeo:'Vimeo',patreon:'Patreon',pinterest:'Pinterest',reddit:'Reddit',telegram:'Telegram'};
