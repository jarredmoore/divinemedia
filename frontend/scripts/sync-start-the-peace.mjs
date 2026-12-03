// Explicit published-content snapshot. Does not write to Sanity or import media.
import {writeFile} from 'node:fs/promises';
const url=new URL('https://uorhvs2f.api.sanity.io/v2025-02-19/data/query/production');
url.searchParams.set('perspective','published');
url.searchParams.set('query','*[_type in ["stpPage","stpPhoto"] && !(_id in path("drafts.**")) && enabled != false]{_id,_type,title,description,pageKey,alt,category,featured,order,socialImage{asset->{url}},image{asset->{url}}}');
const response=await fetch(url,{signal:AbortSignal.timeout(15000)});
if(!response.ok)throw Error(`CMS read failed (${response.status}); snapshot unchanged`);
const {result}=await response.json();
const image=(value,width=1200)=>{try{const u=new URL(value?.asset?.url);if(u.protocol!=='https:'||u.hostname!=='cdn.sanity.io')return '';u.searchParams.set('w',width);u.searchParams.set('auto','format');u.searchParams.set('fit','max');return u.href}catch{return ''}};
const home=result.find(d=>d._type==='stpPage'&&d.pageKey==='index');
if(!home)throw Error('Published homepage missing; snapshot unchanged');
const photos=result.filter(d=>d._type==='stpPhoto'&&image(d.image)).sort((a,b)=>Number(b.featured||false)-Number(a.featured||false)||(a.order||0)-(b.order||0)).map(d=>({id:d._id,title:d.title,alt:d.alt||d.title,category:d.category,image:image(d.image,960)}));
if(!photos.length)throw Error('Published gallery empty; snapshot unchanged');
const data={source:'Sanity published content',projectId:'uorhvs2f',dataset:'production',syncedAt:new Date().toISOString(),description:home.description,hero:photos.find(p=>p.category==='Community')?.image||photos[0].image,photos};
await writeFile(new URL('../src/data/start-the-peace.json',import.meta.url),JSON.stringify(data,null,2)+'\n');
console.log(`Synced ${photos.length} published photos; no drafts, video files or accounts imported.`);
