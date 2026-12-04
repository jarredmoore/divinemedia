// Only explicitly published excerpt files belong here; never full native source URLs.
export function channelPreviews(channel){return (channel.previews||[]).filter(p=>Number.isInteger(p.avideoId)&&/^\/audio-previews\/[a-z0-9-]+\.mp3$/.test(p.audioUrl)).map(p=>({...p,type:'Listen',duration:'00:01:30',preview:true,meta:{artist:p.artist,album:'90-second preview'}}))}
