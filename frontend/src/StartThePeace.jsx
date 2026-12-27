import SiteHeader from './SiteHeader.jsx';
import React,{useEffect,useRef,useState} from 'react';
import {ArrowLeft,ArrowUpRight,Share2} from './GlassIcons.jsx';
import {usePlatform} from './PlatformContext.jsx';
import PlatformWorkspace from './PlatformWorkspace.jsx';
import {workspace} from './platform-client.mjs';
import MediaImageViewer from './MediaImageViewer.jsx';
import UnifiedPlayer from './UnifiedPlayer.jsx';
import content from './data/start-the-peace.json';
import './start-the-peace.css';
const featuredFilm = {
 avideoId: 116,
 title: 'Pop One of These',
 type: 'Watch',
 img: 'https://startthepeace.com/assets/pop-one-of-these-poster.webp',
};

export default function StartThePeace(){
 const filmDialog = useRef(null);
 const [watchFilm, setWatchFilm] = useState(false);
 const openFilm = () => {
  filmDialog.current.showModal();
  setWatchFilm(true);
 };
 const {session}=usePlatform(),[category,setCategory]=useState('All'),[page,setPage]=useState(0),[notice,setNotice]=useState(''),[photo,setPhoto]=useState(null);
 const photoHash=p=>'photo-'+encodeURIComponent(p.id);
 const openPhoto=p=>{setPhoto(p);history.pushState(null,'','#'+photoHash(p))};
 const closePhoto=()=>{setPhoto(null);history.replaceState(null,'',location.pathname+location.search)};
 const stepPhoto=direction=>{const i=content.photos.findIndex(p=>p.id===photo?.id);openPhoto(content.photos[(i+direction+content.photos.length)%content.photos.length])};
 useEffect(()=>{const read=()=>setPhoto(content.photos.find(p=>location.hash==='#'+photoHash(p))||null);read();addEventListener('hashchange',read);return()=>removeEventListener('hashchange',read)},[]);
 useEffect(()=>{document.title='Start the Peace · Divine Media'},[]);
 const categories=['All',...new Set(content.photos.map(p=>p.category).filter(Boolean))],photos=content.photos.filter(p=>category==='All'||p.category===category),pages=Math.ceil(photos.length/9);
 const share=async()=>{try{const url=location.origin+'/channel/start-the-peace';if(navigator.share)await navigator.share({title:'Start the Peace · Divine Media',url});else{await navigator.clipboard.writeText(url);setNotice('Channel link copied.')}}catch(e){if(e.name!=='AbortError')setNotice('Copy this page’s address to share.')}};
 return <div className="stp-channel"><SiteHeader/><main><section className="stp-channel-hero" style={{'--stp-art':`url("${content.hero}")`}}><div><p className="stp-kicker">DIVINE MEDIA / COMMUNITY & CULTURE</p><h1>Start the<br/><em>Peace.</em></h1><p>{content.description||'Film, music and creative opportunity. A St. Louis community in motion.'}</p><div className="stp-actions"><a href="#stp-gallery">Explore the community<ArrowUpRight size={18}/></a><button onClick={share}><Share2 size={17}/>Share</button></div></div></section><nav className="stp-sections" aria-label="Channel sections"><a href="#stp-film">Featured film</a><a href="#stp-gallery">Gallery</a><a href="#stp-projects">Projects</a><a href="#stp-about">About</a>{Number(session?.user?.id)===1&&<button onClick={()=>workspace('videos')}>Manage media</button>}</nav>
 <section id="stp-film" className="stp-featured-film" aria-labelledby="stp-film-title">
  <img className="stp-film-art" src={featuredFilm.img} alt="Pop One of These poster with credits for KyJuan and RemRod" width="1536" height="1024" loading="lazy"/>
  <div>
   <p className="stp-kicker">FEATURED FILM TEASER</p>
   <h2 id="stp-film-title">{featuredFilm.title}</h2>
   <p>One choice. Three lives.</p>
   <button type="button" onClick={openFilm} aria-haspopup="dialog">Watch the teaser</button>
  </div>
 </section>
 <dialog ref={filmDialog} className="stp-film-dialog" aria-label={featuredFilm.title} onClose={()=>setWatchFilm(false)}>
  <button type="button" onClick={()=>filmDialog.current.close()}>Close player</button>
  {watchFilm && <UnifiedPlayer item={featuredFilm}/>}
 </dialog>
 <section id="stp-gallery"><p className="stp-kicker">COMMUNITY IN MOTION</p><h2>The people. The moments.</h2><div className="stp-filters" role="group" aria-label="Gallery categories">{categories.map(c=><button key={c} aria-pressed={c===category} onClick={()=>{setCategory(c);setPage(0)}}>{c}</button>)}</div><div className="stp-gallery">{photos.slice(page*9,page*9+9).map(p=><figure key={p.id}><button type='button' onClick={()=>openPhoto(p)} aria-label={'View '+p.alt}><img src={p.image} alt={p.alt} loading="lazy" width="960" height="720"/></button><figcaption>{p.category||p.title}</figcaption></figure>)}</div><nav className="stp-pagination" aria-label="Gallery pages"><button disabled={!page} onClick={()=>setPage(p=>p-1)}>Previous</button><span aria-live="polite">Page {page+1} of {pages}</span><button disabled={page>=pages-1} onClick={()=>setPage(p=>p+1)}>Next</button></nav></section><section id="stp-projects"><p className="stp-kicker">OPPORTUNITY. PURPOSE. POSSIBILITY.</p><h2>Creative work. Shared purpose.</h2><div className="stp-projects">{[['Film & soundtrack','Music, filmmaking and community storytelling.','join.html'],['The Six School Challenge','Explore the youth creative-production initiative.','six-school-challenge.html'],['Community & merchandise','Discover the work and support the movement.','merch.html']].map(([title,description,path])=><article key={title}><h3>{title}</h3><p>{description}</p><a href={'https://startthepeace.com/'+path} target="_blank" rel="noopener noreferrer">Visit project<ArrowUpRight size={16}/></a></article>)}</div></section><section id="stp-about"><p className="stp-kicker">ABOUT START THE PEACE</p><h2>Since we can’t stop the violence,<br/>start the peace.</h2><p>A St. Louis community and youth-opportunity platform connecting film, music, creative education and community storytelling.</p><a href="https://startthepeace.com/" target="_blank" rel="noopener noreferrer">Start the Peace website<ArrowUpRight size={16}/></a></section><p role="status">{notice}</p></main><footer>START THE PEACE / PRESENTED BY DIVINE MEDIA</footer><MediaImageViewer photo={photo} onClose={closePhoto} onPrevious={()=>stepPhoto(-1)} onNext={()=>stepPhoto(1)} shareUrl={photo?'https://divinemedia.us/channel/start-the-peace#'+photoHash(photo):''}/><PlatformWorkspace items={[]} onOpenItem={()=>{}}/></div>
}
