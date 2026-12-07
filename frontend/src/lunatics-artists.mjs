import {kyjuanProfile} from './kyjuan-profile.mjs';
// Managed public presentation. Native creator accounts can be linked when provisioned.
const group={name:'St. Lunatics',href:'/channel/st-lunatics'};
const base={heroFullBleed:true,memberOf:'St. Lunatics',managedBy:'DivineCreative',nativeUserId:null,releases:[],merchandise:[],artworkCredit:'From the Divine Creative Group archive',galleryTitle:'Moments behind the music.',relatedChannels:[group]};
export const lunaticsArtists=[{
 ...base,slug:'nelly',name:'Nelly',role:'Recording artist',byline:'Recording artist · St. Lunatics',description:'Music, studio moments and creative culture. Step into Nelly’s world, presented by Divine Media.',portrait:'/artists/nelly/studio.webp',header:'/artists/nelly/studio.webp',socialImage:'/artists/nelly/social-v1.jpg',heroPosition:'68% center',heroPositionMobile:'65% center',
 gallery:[]
},{
 ...base,slug:'city-spud',name:'City Spud',role:'President of Derrty Entertainment',byline:'St. Lunatics · President of Derrty Entertainment',description:'Music, portraits and moments from the Derrty Entertainment archive. City Spud’s creative world, presented by Divine Media.',portrait:'/artists/city-spud/portrait.webp',header:'/artists/city-spud/car-portrait.webp',socialImage:'/artists/city-spud/social-v1.jpg',heroPosition:'45% center',heroPositionMobile:'28% center',
 gallery:[{id:'portrait',title:'City Spud — portrait',image:'/artists/city-spud/portrait.webp',layout:'portrait',width:960,height:1440},{id:'car-portrait',title:'City Spud — from the archive',image:'/artists/city-spud/car-portrait.webp',layout:'wide',width:1440,height:1025},{id:'event',title:'Derrty Entertainment — event archive',image:'/artists/city-spud/event-archive.webp',layout:'portrait',width:1600,height:2400}]
},{
 ...base,slug:'kyjuan',name:'Kyjuan',role:'Recording artist',byline:'Recording artist · St. Lunatics',description:'Music, community and creative projects. Explore Kyjuan’s connections across the St. Lunatics and Start the Peace creative network.',...kyjuanProfile,portrait:'/artists/kyjuan/identity.svg',header:'/artists/kyjuan/identity.svg',socialImage:'/artists/kyjuan/social-v1.jpg',gallery:[],placeholderArtwork:true,relatedChannels:[group,{name:'Start the Peace',href:'/channel/start-the-peace'}]
},{
 ...base,slug:'slo-down',name:'Slo Down',role:'Artist',byline:'Artist · St. Lunatics',description:'A place for the music, imagery and projects behind the artist. Slo Down, presented by Divine Media.',portrait:'/artists/slo-down/portrait.webp',header:'/artists/slo-down/portrait.webp',socialImage:'/artists/slo-down/social-v2.jpg',heroPosition:'center 15%',heroPositionMobile:'center top',heroShade:'linear-gradient(0deg,#000 0%,#000c 28%,transparent 78%),linear-gradient(90deg,#0008,transparent 75%)',gallery:[]
}];
