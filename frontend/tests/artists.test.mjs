import test from 'node:test';import assert from 'node:assert/strict';
import {artistFromPath,featuredArtists,releasePreviews,artistTrackTitle} from '../src/artists.mjs';
test('artist routes resolve only the approved roster',()=>{
 assert.equal(artistFromPath('/artists/murphy-lee').name,'Murphy Lee');assert.equal(artistFromPath('/artists/murphy-lee/').name,'Murphy Lee');
 for(const p of ['/artists/unknown','/artists/../admin','/artists/murphy-lee/private','/channel/admin'])assert.equal(artistFromPath(p),null);
});
test('DVD bonus never becomes a public listening or download product',()=>{
 const release=featuredArtists[0].releases.find(r=>r.id==='you-see-me');assert.equal(release.privateBonus,true);assert.deepEqual(release.previewIds,[]);
 assert.deepEqual(releasePreviews({...release,previewIds:[1]},[{avideoId:1,type:'Listen',audioUrl:'https://media.divinemedia.us/videos/bonus.mp3'}]),[]);
 assert(!('downloadUrl'in release));assert(!('archive'in release));
});
test('listening previews preserve approved selection and drop private, absent and non-audio records',()=>{
 const release={previewIds:[4,1,2,3,5,6]},items=[{avideoId:1,type:'Listen',audioUrl:'/a.mp3'}, {avideoId:2,type:'Listen',audioUrl:'/private.mp3',visibility:'private'},{avideoId:3,type:'Listen',audioUrl:null},{avideoId:4,type:'Listen',audioUrl:'/b.mp3',status:'a'},{avideoId:5,type:'Watch',audioUrl:'/not-audio.mp3'},{avideoId:6,type:'Listen',audioUrl:'/draft.mp3',status:'i'}];
 assert.deepEqual(releasePreviews(release,items).map(i=>i.avideoId),[4,1]);
});
test('official purchase destinations remain release specific; masters are not web assets',()=>{
 const artist=featuredArtists[0];assert.equal(new URL(artist.releases.find(r=>r.id==='you-see-me').checkout).pathname,'/Home/Details/2');assert.equal(new URL(artist.releases.find(r=>r.id==='2nd-time-around').checkout).pathname,'/Home/Details/4');
 for(const release of artist.releases.filter(r=>r.checkout)){const u=new URL(release.checkout);assert.equal(u.origin,'https://store.newmurph.com');assert(!u.username&&!u.password)}
 for(const art of artist.gallery){assert(art.image.startsWith('/artists/murphy-lee/'));assert(art.image.endsWith('.webp'));assert(art.width>0&&art.height>0)}
 assert.equal(artist.merchandise.length,0);
});
test('track display formatting leaves native records untouched',()=>{const item={title:'1DIVINEIntro'};assert.equal(artistTrackTitle(item.title),'DIVINE Intro');assert.equal(item.title,'1DIVINEIntro');assert.equal(artistTrackTitle('12FlowersandBars'),'Flowersand Bars')});

test('four offerings pair the colorful companion CD with the You See Me DVD',()=>{const releases=featuredArtists[0].releases;assert.equal(releases.filter(r=>r.checkout).length,4);const lead=releases[0];assert.equal(lead.id,'murphy-lee-vs-jay-e');assert.equal(lead.checkout,undefined);assert.deepEqual(lead.previewIds,[]);const dvd=releases.find(r=>r.id==='you-see-me'),album=releases.find(r=>r.id==='you-see-me-cd');assert.equal(album.includedWith,dvd.id);assert.notEqual(album.cover,dvd.cover);assert.equal(album.cover,'/artists/murphy-lee/murph-or-die-companion.webp');assert.equal(album.coverFit,'contain');assert(!releases.some(r=>r.id==='ml10'));assert.equal(album.checkout,dvd.checkout);assert.equal(album.privateBonus,true);assert.deepEqual(releasePreviews(album,[]),[])});

test('Lunatics presentations link the existing managed roster to staged native identities without fabricating offers',()=>{
 for(const slug of ['nelly','city-spud','kyjuan','slo-down']){const a=artistFromPath('/artists/'+slug);assert(a);assert.equal(a.memberOf,'St. Lunatics');assert.equal(a.nativeUserId,({nelly:8,'city-spud':10,kyjuan:9,'slo-down':11})[slug]);assert(a.heroFullBleed);assert.equal(a.releases.length,0);assert(!a.store);assert(a.relatedChannels.some(c=>c.href==='/channel/st-lunatics'));assert(a.socialImage.startsWith('/artists/'+slug+'/'));}
 assert.equal(artistFromPath('/artists/nelly').gallery.length,0);
 assert(artistFromPath('/artists/kyjuan').placeholderArtwork);assert.equal(artistFromPath('/artists/slo-down').portrait,'/artists/slo-down/portrait.webp');assert(!artistFromPath('/artists/slo-down').placeholderArtwork);
});
