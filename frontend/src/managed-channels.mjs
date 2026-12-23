// Presentation profiles only. Native users, playlists and media permissions remain authoritative.
export const managedChannels=[{
 slug:'planet-derrty',directoryListed:false,name:'PLANET DERRTY',byline:'Derrty Entertainment · Music. Artists. Culture.',
 href:'/channel/planet-derrty',portrait:'/channels/planet-derrty/cosmos.webp',
 description:'A collection of music from Derrty Entertainment artists, curated and presented on Divine Media.',
 ownerId:1,playlistId:372,previews:[{"avideoId": 39, "title": "Check", "artist": "St. Lunatics", "audioUrl": "/audio-previews/check-full-c34f4197dd.mp3", "publicFull": true, "duration": "00:04:28"}, {"avideoId": 68, "title": "Get Low 2 Da Flo", "artist": "St. Lunatics", "audioUrl": "/audio-previews/get-low-2-da-flo-90-b448afd08b.mp3"}],recordIds:Array.from({length:31},(_,i)=>i+39)
},{
 slug:'start-the-peace',name:'Start the Peace',href:'/channel/start-the-peace',
 byline:'Film. Music. Community. Opportunity.',portrait:'/channels/start-the-peace/logo.png',
 description:'A St. Louis community and youth-opportunity platform.',
 status:'presentation-review',nativeUserId:null
},{
 slug:'st-lunatics',name:'St. Lunatics',href:'/channel/st-lunatics',portrait:'/channels/st-lunatics/logo-thumb.webp',brandLogo:true,byline:'St. Louis. Music. History.',description:'Music, film and stories from the St. Lunatics creative network.',nativeUserId:null
},{
 slug:'derrty-player',listed:false,name:'Derrty Player',href:'/channel/derrty-player',portrait:'/channels/planet-derrty/cosmos.webp',byline:'Derrty Entertainment / The listening room',description:'A modern listening room inspired by the original Derrty Player archive.',ownerId:1,playlistId:372,previews:[{"avideoId": 40, "title": "Swagg On The Corner", "artist": "Murphy Lee", "audioUrl": "/audio-previews/swagg-on-the-corner-90-d1ca2c73ad.mp3"}, {"avideoId": 41, "title": "What It Dew", "artist": "Murphy Lee & Yo Gotti", "audioUrl": "/audio-previews/what-it-dew-90-30e6575361.mp3"}],recordIds:[39,42,61,40,41],nativeUserId:null
},{
 slug:'trife-trizzil',name:'Trife Trizzil',featuredMediaIds:[],hiddenMediaIds:[82],bio:'Trife Trizzil (Sean E. Kelly) is a DJ, producer, and songwriter whose career includes serving as Nelly’s official tour DJ and a longtime affiliation with Derrty Entertainment. His Divine Media listening room brings together mixes, original tracks, and DJ drops.',creatorName:'Trife Trizzil',kind:'dj',kicker:'DIVINE MEDIA / DJ & CREATOR',heroLines:['TRIFE','TRIZZIL.'],href:'/channel/trife-trizzil',portrait:'/channels/trife-trizzil/dj-room.svg',headerImage:'/channels/trife-trizzil/dj-room.svg',byline:'Mixes. Tracks. DJ drops.',description:'Step into Trife Trizzil’s listening room: old-school mixes, original audio and DJ drops, managed on Divine Media.',ownerId:1,playlistId:377,previews:[{"avideoId": 70, "title": "We\u2019ll always rep St. Louis", "artist": "Potzee Spifwell (Quor), Blue Ghost (Taylor Made), Murphy Lee (St. Lunatics)", "audioUrl": "/audio-previews/well-always-rep-st-louis-full-0f592df447.mp3", "publicFull": true, "duration": "00:03:47"}],recordIds:[70,74,75,76],collection:'Trife Trizzil — Mixes & Drops',dynamicPlaylist:true,acceptNativeAudio:true,nativeUserId:null
},{slug:'derrty-djs',name:'Derrty DJs',href:'/channel/derrty-djs',portrait:'/channels/derrty-djs/logo.webp',brandLogo:true,byline:'We run these streets.',description:'The Midwest DJ network. Original artwork, mixes and listening rooms.',nativeUserId:null}];
managedChannels.push({slug:'lb-photography',name:'LB Photography',href:'/channel/lb-photography',portrait:'/channels/lb-photography/official-logo.webp',brandLogo:true,byline:'Photography. Photojournalism. Lawrence Bryant.',description:'Explore photography and collaborative projects from Lawrence Bryant, known as LB.',socialImage:'/channels/lb-photography/social-v1.jpg',creatorSlug:'lawrence-bryant',nativeUserId:null});
managedChannels.push({slug:'ferguson-justified',name:'Ferguson Justified',href:'/channel/ferguson-justified',portrait:'/channels/ferguson-justified/feature.webp',byline:'Lawrence Bryant / LB Photography',description:'Ferguson through the lens of Lawrence Bryant. Photography, witness and the historical record.',socialImage:'/channels/ferguson-justified/social-v1.jpg',creatorSlug:'lawrence-bryant',nativeUserId:null});
export function managedChannelFromPath(path){return managedChannels.find(c=>path===c.href||path===c.href+'/')||null}
export const planetDerrty=managedChannels[0];

export const derrtyPlayer=managedChannels.find(c=>c.slug==='derrty-player');

export const trifeTrizzil=managedChannels.find(c=>c.slug==='trife-trizzil');

export const listedChannels=managedChannels.filter(channel=>channel.listed!==false);
