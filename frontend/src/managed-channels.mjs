// Presentation profiles only. Native users, playlists and media permissions remain authoritative.
export const managedChannels=[{
 slug:'planet-derrty',name:'PLANET DERRTY',byline:'Derrty Entertainment · Music. Artists. Culture.',
 href:'/channel/planet-derrty',portrait:'/icons/divine-logo.svg',
 description:'A collection of music from Derrty Entertainment artists, curated and presented on Divine Media.',
 ownerId:1,playlistId:372,recordIds:Array.from({length:31},(_,i)=>i+39)
},{
 slug:'start-the-peace',name:'Start the Peace',href:'/channel/start-the-peace',
 byline:'Film. Music. Community. Opportunity.',portrait:'/channels/start-the-peace/logo.png',
 description:'A St. Louis community and youth-opportunity platform.',
 status:'presentation-review',nativeUserId:null
},{
 slug:'st-lunatics',name:'St. Lunatics',href:'/channel/st-lunatics',portrait:'/icons/divine-logo.svg',byline:'St. Louis. Music. History.',description:'Music, film and stories from the St. Lunatics creative network.',nativeUserId:null
},{
 slug:'derrty-player',name:'Derrty Player',href:'/channel/derrty-player',portrait:'/icons/divine-logo.svg',byline:'Derrty Entertainment / The listening room',description:'A modern listening room inspired by the original Derrty Player archive.',ownerId:1,playlistId:372,recordIds:[39,42,61,40,41],nativeUserId:null
}];
export function managedChannelFromPath(path){return managedChannels.find(c=>path===c.href||path===c.href+'/')||null}
export const planetDerrty=managedChannels[0];

export const derrtyPlayer=managedChannels.find(c=>c.slug==='derrty-player');
