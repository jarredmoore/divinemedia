// AVideo's native Featured flag is the sole homepage selection source.
export function spotlightItems(items){return items.filter(i=>i.featured===true).sort((a,b)=>(Number.isInteger(a.spotlightOrder)&&a.spotlightOrder>=0?a.spotlightOrder:Infinity)-(Number.isInteger(b.spotlightOrder)&&b.spotlightOrder>=0?b.spotlightOrder:Infinity))}
// Only direct public catalog video is eligible for a decorative muted preview.
// Embeds, private items and signed-in review media stay in the permissioned player.
export function spotlightVideo(item){
 if(!item?.featured||item.type!=='Watch'||['private','unlisted'].includes(item.visibility)||item.status&&item.status!=='a')return null;
 try{const u=new URL(item.videoUrl);if(u.protocol==='https:'&&!u.username&&!u.password&&['media.divinemedia.us','divinemedia.us'].includes(u.hostname)&&/\.(mp4|webm)$/i.test(u.pathname))return u.href}catch{}
 return null;
}

// Preview in-points are tied to native records, not titles or normal player playback.
export function spotlightStart(item){return ({89:10,84:4})[Number(item?.avideoId||item?.id)]||0}
