export const pressStories=[{
 slug:'murphy-lee-st-louis-sound',nativeType:'article',nativeArticleId:115,status:'published',datePublished:'2026-12-12T13:16:28Z',
 title:'Murphy Lee. A voice in St. Louis history.',eyebrow:'FROM THE DIVINE CREATIVE ARCHIVE',
 summary:'Music, community and the moments behind the headlines. Revisiting Murphy Lee’s place in the St. Louis Sound opening weekend.',
 author:'DivineCreative',eventDate:'2021-08-28',artist:'Murphy Lee',creatorSlug:'murphy-lee',
 image:'/press/murphy-lee/official-live-v2.jpg',fallbackImage:'/press/murphy-lee/official-live.webp',imageAlt:'Murphy Lee performing on stage in a St. Louis Blues jersey',imageCredit:'Captured by Videll — credit retained from the supplied photograph.',
 sections:[
 {heading:'The city. The sound. The story.',text:'An artist’s story lives beyond the stage. It lives in the images, the collaborations and the moments a city chooses to remember. This Divine Media archive feature brings Murphy Lee’s live-performance imagery together with the public record of St. Louis Sound at the Missouri History Museum.'},
 {heading:'An opening weekend for St. Louis music',text:'The museum’s opening-weekend program listed Murphy Lee for the August 28, 2021 ribbon-cutting with Missouri Historical Society president Dr. Frances Levine. The St. Louis American subsequently documented the opening weekend in a photo gallery. These references place the event in its historical context; they are not announcements for an upcoming performance.'},
 {heading:'The archive continues',text:'Divine Media is building a home for the original music, video, artwork and production stories behind this creative network. Albums, performances and behind-the-scenes projects can be connected here without losing the people who made them. New archive releases will retain their own source records, credits and access settings.'}
 ],
 sources:[
 {title:'St. Louis Sound opening weekend',publisher:'Forest Park Forever',date:'2021-08-28',url:'https://www.forestparkforever.org/calendar/2021/stlouissound'},
 {title:'St. Louis Sound exhibit opens at the Missouri History Museum',publisher:'The St. Louis American',date:'2021-08-30',url:'https://www.stlamerican.com/entertainment/st-louis-sound-exhibit-opens-at-the-missouri-history-museum/'},
 {title:'St. Louis Sound exhibit preview',publisher:'The St. Louis American',date:'2021-08-13',url:'https://www.stlamerican.com/entertainment/st-louis-sound-to-feature-murphy-lee-hundreds-of-historic-artifacts/'},
 {title:'314 Day Special — contemporary context',publisher:'Nine PBS / PBS',date:'2025-03-10',url:'https://www.pbs.org/video/march-10-2025-314-day-special-mmtqib/'}
 ],
 archiveCredits:[]
}];
export function articleSchema(story){return {'@context':'https://schema.org','@type':'Article',headline:story.title,datePublished:story.datePublished,articleSection:'Music & culture',keywords:['Murphy Lee','St. Louis Sound','St. Lunatics','music history'],description:story.summary,url:'https://divinemedia.us/articles/'+story.slug,mainEntityOfPage:'https://divinemedia.us/articles/'+story.slug,author:{'@type':'Organization',name:story.author},publisher:{'@type':'Organization',name:'Divine Media',url:'https://divinemedia.us'},image:{'@type':'ImageObject',url:'https://divinemedia.us'+story.image,caption:story.imageAlt,creditText:story.imageCredit},about:{'@type':'Person',name:story.artist},temporalCoverage:story.eventDate,citation:story.sources.map(s=>s.url),creativeWorkStatus:story.status==='draft'?'Draft':'Published'};}
// AVideo's Articles plugin stores article body in the native Video description.
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function nativeArticleDraft(story){return {type:'article',title:story.title,status:'i',description:'<p>'+esc(story.summary)+'</p>'+story.sections.map(s=>'<h2>'+esc(s.heading)+'</h2><p>'+esc(s.text)+'</p>').join('')+'<h2>Supporting references</h2><ul>'+story.sources.map(s=>{const u=new URL(s.url);if(u.protocol!=='https:')throw Error('References must use HTTPS');return '<li><a href="'+esc(u.href)+'">'+esc(s.publisher+' — '+s.title)+'</a></li>'}).join('')+'</ul>',metadata:{schema:articleSchema(story),credits:story.archiveCredits,nativeArticleId:story.nativeArticleId||null,sourceOfTruth:story.nativeArticleId?'native AVideo article '+story.nativeArticleId:'native AVideo article after authorized intake'}};}

export function recoverPressImage(event,story){const image=event.currentTarget;if(image.dataset.pressFallback)return;image.dataset.pressFallback='true';image.src=story.fallbackImage||'/placeholder.svg';}

export const stLunaticsReferences=[
 {id:'gimmie-1997',title:'Gimmie What U Got — 1997',publisher:'Discogs · release 1766979',byline:'D2 Entertainment · D2E0024 · US cassette single',description:'The 1997 cassette release lists a radio edit and instrumental, with production credited to Jay E. Explore the original catalog entry and its release credits.',url:'https://www.discogs.com/release/1766979-St-Lunatics-Gimmie-What-U-Got'},
 {id:'get-low-2009',title:'Get Low 2 Da Flo — the 2009 coverage',publisher:'HipHop-N-More',date:'2009-05-03',byline:'Navjosh · May 3, 2009',description:'Contemporary coverage of the St. Lunatics track, with production credited to Play-N-Skillz.',url:'https://hiphop-n-more.com/2009/05/st-lunatics-get-low-2-da-flo/'},
 {id:'shared-tiktok',title:'A clip shared by the community',publisher:'TikTok · @rnb_hiphop_live',byline:'Shared reference',description:'Open the supplied TikTok post on its source platform. Performance details and credits are awaiting review.',url:'https://www.tiktok.com/@rnb_hiphop_live/video/7533308292009970966'}
];
