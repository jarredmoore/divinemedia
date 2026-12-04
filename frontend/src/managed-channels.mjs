// Presentation profiles only. Native users, playlists and media permissions remain authoritative.
export const managedChannels=[{
 slug:'planet-derrty',name:'PLANET DERRTY',byline:'Derrty Entertainment · Music. Artists. Culture.',
 href:'/channel/planet-derrty',portrait:'/channels/planet-derrty/cosmos.webp',
 description:'A collection of music from Derrty Entertainment artists, curated and presented on Divine Media.',
 ownerId:1,playlistId:372,recordIds:Array.from({length:31},(_,i)=>i+39)
},{
 slug:'start-the-peace',name:'Start the Peace',href:'/channel/start-the-peace',
 byline:'Film. Music. Community. Opportunity.',portrait:'/channels/start-the-peace/logo.png',
 description:'A St. Louis community and youth-opportunity platform.',
 status:'presentation-review',nativeUserId:null
},{
 slug:'st-lunatics',name:'St. Lunatics',href:'/channel/st-lunatics',portrait:'/channels/st-lunatics/city-free.webp',byline:'St. Louis. Music. History.',description:'Music, film and stories from the St. Lunatics creative network.',nativeUserId:null
},{
 slug:'derrty-player',name:'Derrty Player',href:'/channel/derrty-player',portrait:'/channels/planet-derrty/cosmos.webp',byline:'Derrty Entertainment / The listening room',description:'A modern listening room inspired by the original Derrty Player archive.',ownerId:1,playlistId:372,recordIds:[39,42,61,40,41],nativeUserId:null
},{
 slug:'trife-trizzil',name:'Trife Trizzil',creatorName:'Trife Trizzil',kind:'dj',kicker:'DIVINE MEDIA / DJ & CREATOR',heroLines:['TRIFE','TRIZZIL.'],href:'/channel/trife-trizzil',portrait:'/channels/trife-trizzil/dj-room.svg',headerImage:'/channels/trife-trizzil/dj-room.svg',byline:'Nelly’s touring DJ. Mixes. Tracks. DJ drops.',description:'Step into Trife Trizzil’s listening room: Nelly’s touring DJ, with old-school mixes, original audio and DJ drops, managed on Divine Media.',ownerId:1,playlistId:377,recordIds:[70,74,75,76],collection:'Trife Trizzil — Mixes & Drops',dynamicPlaylist:true,acceptNativeAudio:true,nativeUserId:null
},{slug:'derrty-djs',name:'Derrty DJs',href:'/channel/derrty-djs',portrait:'/channels/derrty-djs/logo.webp',brandLogo:true,byline:'We run these streets.',description:'The Midwest DJ network. Original artwork, mixes and listening rooms.',nativeUserId:null}];
export function managedChannelFromPath(path){return managedChannels.find(c=>path===c.href||path===c.href+'/')||null}
export const planetDerrty=managedChannels[0];

export const derrtyPlayer=managedChannels.find(c=>c.slug==='derrty-player');

export const trifeTrizzil=managedChannels.find(c=>c.slug==='trife-trizzil');
