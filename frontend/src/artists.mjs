import {tdubboArtist} from './tdubbo-artist.mjs';
import {lunaticsArtists} from './lunatics-artists.mjs';
// Approved public presentation only. No masters, private soundtrack files or download grants.
export const featuredArtists=[{
 slug:'murphy-lee',name:'Murphy Lee',fullName:'Tohri “Murphy Lee” Harper',nativeUserId:7,brand:{wordmarkStyle:'condensed',fontFamily:'Anton',fontMatch:'Condensed display approximation inspired by the supplied release poster',ink:'#FFFFFF',surface:'#000000'},byline:'National recording artist · St. Lunatics',
 description:'Tohri “Murphy Lee” Harper. Music, film, and the artwork behind the releases. Explore Murphy Lee’s world, presented by Divine Media.',
 portrait:'/artists/murphy-lee/portrait.webp',header:'/artists/murphy-lee/studio-background.webp',heroFullBleed:true,store:'https://store.newmurph.com/',
 profileSources:[{name:'IMDb',href:'https://www.imdb.com/name/nm1197337/'}],
 artworkCredit:'Artwork by Divine Creative Group',
 videoPlaylistId:376,videoIds:[73,72,36,89,86,87,88],
 releases:[
  {id:'murphy-lee-vs-jay-e',title:'Murphy Lee vs Jay E',kind:'Latest album announcement',cover:'/artists/murphy-lee/murphy-lee-vs-jay-e-poster.png',coverFit:'contain',url:'https://www.instagram.com/murphyleevsjaye/',urlLabel:'Follow the release',announcement:{artists:['Murphy Lee','Jay E'],release:'December 18',presale:'December 11'},description:'Murphy Lee and Jay E. Presale starts December 11. Album drops December 18 on all music platforms.',previewIds:[]},
  {id:'you-see-me',title:'You See Me DVD',kind:'Documentary + companion soundtrack',cover:'/artists/murphy-lee/you-see-me-dvd.webp',description:'The documentary and its companion soundtrack, together as the DVD release.',checkout:'https://store.newmurph.com/Home/Details/2',checkoutLabel:'View DVD release',privateBonus:true,previewIds:[]},
  {id:'2nd-time-around',title:'2nd Time Around',kind:'Album',cover:'/2ndTimeAround.jpg',description:'Explore the project and listen to the artist’s published previews.',checkout:'https://store.newmurph.com/Home/Details/4',checkoutLabel:'View album',nativePlaylistId:129,previewIds:[15,13,11,14,16,21,23,22,25,28,27,29,26,24]},
  {id:'murphys-law',title:'Murphy’s Law DVD',kind:'DVD + free ML10 album',cover:'/artists/murphy-lee/murphys-law.webp',description:'The 10th anniversary documentary, with the ML10 companion album included free.',checkout:'https://store.newmurph.com/Home/Details/1',checkoutLabel:'View DVD package',privateBonus:true,previewIds:[]},
  {id:'you-see-me-cd',title:'You See Me companion CD',kind:'Companion CD inside the DVD',cover:'/artists/murphy-lee/you-see-me-cover.webp',coverFit:'contain',description:'The companion album included free inside the You See Me DVD package. Not sold separately.',checkout:'https://store.newmurph.com/Home/Details/2',checkoutLabel:'View included DVD package',privateBonus:true,previewIds:[],includedWith:'you-see-me'}
 ],
 discography:[
  {id:'im-free',title:'I’m Free',kind:'Mixtape',cover:'/artists/murphy-lee/im-free.webp',description:'Murphy Lee’s I’m Free mixtape, with original UC ME cover artwork from the Divine Creative archive.',url:'https://www.discogs.com/release/15576833-Murphy-Lee-Im-Free',source:'View Discogs release'},
  {id:'you-see-me-reference',title:'You See Me',kind:'Catalog reference',cover:'/artists/murphy-lee/you-see-me-cover.webp',description:'Explore the release reference alongside the DVD and included companion CD featured above.',url:'https://www.discogs.com/release/15576741-Murphy-Lee-You-See-Me',source:'View Discogs release'}
 ],
 gallery:[
  {id:'im-free-cover',title:'I’m Free — original mixtape cover artwork',image:'/artists/murphy-lee/im-free.webp',layout:'square',width:700,height:700},
  {id:'exterior',title:'You See Me — exterior artwork',image:'/artists/murphy-lee/package-exterior.webp',layout:'wide',width:2400,height:600},
  {id:'interior',title:'You See Me — interior artwork',image:'/artists/murphy-lee/package-interior.webp',layout:'wide',width:2400,height:600},
  {id:'disc',title:'You See Me — companion album disc',image:'/artists/murphy-lee/oncd.webp',layout:'square',width:850,height:850},
  {id:'dvd',title:'You See Me — documentary disc',image:'/artists/murphy-lee/ondvd.webp',layout:'square',width:850,height:850}
 ],merchandise:[]
}];
featuredArtists.push(...lunaticsArtists,tdubboArtist);
export function artistFromPath(path){const match=/^\/artists\/([a-z0-9-]+)\/?$/.exec(path);return match?featuredArtists.find(a=>a.slug===match[1])||null:null}
export function releasePreviews(release,items){
 if(release.privateBonus)return [];
 const allowed=new Map((items||[]).filter(i=>i.type==='Listen'&&typeof i.audioUrl==='string'&&i.audioUrl&&!['private','unlisted'].includes(i.visibility)&&(!i.status||i.status==='a')).map(i=>[Number(i.avideoId),i]));
 return (release.previewIds||[]).map(id=>allowed.get(Number(id))).filter(Boolean);
}
export function artistTrackTitle(value){return String(value||'').replace(/^\d+\s*[-_. ]?\s*/,'').replace(/([A-Z]+)([A-Z][a-z])/g,'$1 $2').replace(/([a-z])([A-Z])/g,'$1 $2').trim()}
