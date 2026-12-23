import {SignalBackdrop,SignalHero} from './SignalTheme.jsx';
import {PersistentAudioProvider} from './PersistentAudio.jsx';
import {handleSiteLink} from './site-navigation.mjs';
const PublicPlaylist=React.lazy(()=>import('./PublicPlaylist.jsx'));
import {divineCreator} from './public-profile.mjs';
const CreatorLanding=React.lazy(()=>import('./CreatorLanding.jsx'));
import './cinema.css';
import MediaBoard from './MediaBoard.jsx';
import './print.css';
import SiteHeader from './SiteHeader.jsx';
import MediaCollection from './MediaCollection.jsx';
import {applyRouteMetadata} from './route-metadata.mjs';
import SpotlightHero from './SpotlightHero.jsx';
import {discoveryRoutes,discoveryTab,normalizeRoutePath} from './site-routes.mjs';
import PrivacyPage from './PrivacyPage.jsx';
import LegalFooter from './LegalFooter.jsx';
import {fergusonJustified} from './ferguson-justified.mjs';
import {spotlightItems} from './spotlight.mjs';
import DerrtyDjs from './DerrtyDjs.jsx';
import InstallApp,{InstallProvider} from './InstallApp.jsx';
import DisplayControls from './DisplayControls.jsx';
import {recoverArtwork} from './artwork.mjs';
import React,{useState,useEffect,useRef} from 'react';
import{createRoot}from'react-dom/client';
import{Search,Compass,Clapperboard,Headphones,Radio,Users,Library,Play,ArrowUpRight,Menu,X,Heart,Plus,Volume2,SkipForward,SkipBack,Pause,ArrowLeft,PanelLeftClose,PanelLeftOpen}from'./GlassIcons.jsx';
import './style.css';
import './dcg-tokens.css';
import './dcg-theme.css';
import './cold-black.css';
import {persistTheme} from '../shared/theme.mjs';
import {NativeActions,MediaActions,TrackOptions} from './NativeActions.jsx';
import UnifiedPlayer,{PublicEmbed} from './UnifiedPlayer.jsx';
import {PlatformProvider,usePlatform} from './PlatformContext.jsx';
import PlatformWorkspace from './PlatformWorkspace.jsx';
import {platform,workspace} from './platform-client.mjs';
import {ColdBlackHeader,ColdBlackHero,ThemePicker,readTheme,THEME_KEY} from './ColdBlack.jsx';
import {loadMedia, loadAVideoCatalog, readSaved, writeSaved, avideoOrigin} from './media.js';
import './black-glass.css';
import CosmicBackdrop from './CosmicBackdrop.jsx';
import './cozy-creative.css';
import BackstageHero from './Backstage.jsx';
import './backstage.css';
import FeaturedArtistCard from './FeaturedArtistCard.jsx';
const rosterPreviewEnabled=import.meta.env.VITE_CREATOR_ROSTER_PREVIEW==='true';
const CreatorRosterPreview=rosterPreviewEnabled?React.lazy(()=>import('./CreatorRosterPreview.jsx')):null;
const EditorialPage=React.lazy(()=>import('./EditorialPage.jsx'));
const LBPhotography=React.lazy(()=>import('./LBPhotography.jsx'));
const StLunatics=React.lazy(()=>import('./StLunatics.jsx'));
const StartThePeace=React.lazy(()=>import('./StartThePeace.jsx'));
const PlanetDerrty=React.lazy(()=>import('./PlanetDerrty.jsx'));
const ArtistChannel=React.lazy(()=>import('./ArtistChannel.jsx'));
import {managedChannels,listedChannels,managedChannelFromPath,derrtyPlayer,trifeTrizzil} from './managed-channels.mjs';
import {artistFromPath,featuredArtists} from './artists.mjs';
const photos={
 hero:'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=1600&q=85',
 film:'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=720&q=80',
 concert:'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=720&q=80',
 city:'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=720&q=80',
 portrait:'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=720&q=80',
 sound:'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=720&q=80',
 stage:'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=720&q=80',
 artist:'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=720&q=80'
};
const verifiedLocalVideo={title:'Divine Creative Group — New Media · Art · Entertainment',tag:'DIVINE MEDIA ORIGINAL',img:photos.hero,type:'Watch',avideoId:1,watchUrl:avideoOrigin+'/channel/admin/video/1/divine-creative-group-_-new-media-%C2%B7-art-%C2%B7-entertainment'};
const sampleItems=[
 verifiedLocalVideo,
 {title:'Beyond the Frame',tag:'FILM · 28 MIN',img:photos.film,type:'Watch'},
 {title:'Live from the City',tag:'LIVE PERFORMANCE',img:photos.concert,type:'Live'},
 {title:'The City Speaks',tag:'DOCUMENTARY · 42 MIN',img:photos.city,type:'Watch'},
 {title:'In Her Own Words',tag:'CREATOR SERIES',img:photos.portrait,type:'Creators'},
 {title:'Frequency',tag:'AUDIO · 36 MIN',img:photos.sound,type:'Listen'},
 {title:'After the Lights',tag:'CONCERT FILM',img:photos.stage,type:'Watch'},
 {title:'New Waves',tag:'MUSIC SESSION',img:photos.artist,type:'Listen'}
];
const links=[['Discover',Compass],['Watch',Clapperboard],['Listen',Headphones],['Live',Radio],['Creators',Users],['Categories',Library],['Library',Library]];
function App(){
 const [homepagePlaylists,setHomepagePlaylists]=useState([]);
 useEffect(()=>{const update=e=>setHomepagePlaylists(e.detail);addEventListener('divine:published-playlists',update);return()=>removeEventListener('divine:published-playlists',update)},[]);
 useEffect(()=>{const u=new URL(location.href);if(u.pathname==='/'&&u.searchParams.get('tab')==='Creators'){u.pathname='/creators';u.searchParams.delete('tab');history.replaceState(null,'',u)}},[]);
 const {session,requireAccount,favoriteIds,toggleFavorite}=usePlatform();const routeHandled=useRef(false);
 const[sort,setSort]=useState('newest');
 const[layout,setLayout]=useState(()=>new URLSearchParams(location.search).get('view')==='grid'?'grid':'rows');
 const changeLayout=value=>{setLayout(value);const u=new URL(location.href);u.searchParams.set('view',value);history.pushState(null,'',u)};
 const[artistSlug,setArtistSlug]=useState(()=>artistFromPath(location.pathname)?.slug||null),artistReturn=useRef(null);const artist=featuredArtists.find(a=>a.slug===artistSlug);
 const openArtist=profile=>{setArtistSlug(profile.slug);setQuery('');setTab('Creators');setSelected(null);const u=new URL(location.href);u.pathname='/artists/'+profile.slug;u.hash='';history.pushState(null,'',u);window.scrollTo({top:0,behavior:'instant'})};
 const[theme,setTheme]=useState(readTheme);const cinema=theme==='cinema';const backstage=theme==='backstage'||cinema;const signal=theme==='signal';const coldBlack=theme==='code-black'||backstage||signal;
 const changeTheme=value=>{setTheme(value);window.dispatchEvent(new CustomEvent('divine:theme-change',{detail:value}));window.scrollTo({top:0,behavior:'instant'});try{const u=new URL(location.href);u.searchParams.set('theme',value);history.replaceState(null,'',u)}catch{/* preference still works without URL storage */}};
 useEffect(()=>{document.documentElement.dataset.theme=theme;persistTheme(theme)},[theme]);
 useEffect(()=>{const update=e=>setTheme(e.detail);window.addEventListener('divine:theme-change',update);return()=>window.removeEventListener('divine:theme-change',update)},[]);
 const[sidebarCollapsed,setSidebarCollapsed]=useState(true),[creatorFilter,setCreatorFilter]=useState(null),[tab,setTab]=useState(()=>artistFromPath(location.pathname)?'Creators':discoveryTab(location.pathname,location.search)||'Discover'),[query,setQuery]=useState(''),[menu,setMenu]=useState(false),[saved,setSaved]=useState(readSaved),[selected,setSelected]=useState(null),[items,setItems]=useState(sampleItems),[sourceStatus,setSourceStatus]=useState('sample');
 useEffect(()=>{writeSaved(saved)},[saved]);
 useEffect(()=>{let active=true;const refresh=async()=>{const [feed,api]=await Promise.allSettled([loadMedia(),loadAVideoCatalog()]);if(!active)return;const curated=feed.status==='fulfilled'?feed.value.items:[];const catalog=api.status==='fulfilled'?api.value:[];if(!curated.length&&!catalog.length)return;const merged=[...catalog,...curated];const seen=new Set();const unique=merged.filter(item=>{const key=item.watchUrl||item.title;if(seen.has(key))return false;seen.add(key);return true});if(!catalog.length&&!unique.some(item=>item.watchUrl===verifiedLocalVideo.watchUrl))unique.unshift(verifiedLocalVideo);setItems(unique);setSourceStatus(catalog.length?'avideo':'curated')};refresh();window.addEventListener('divine:homepage-updated',refresh);const timer=window.setInterval(()=>{if(!document.hidden&&!document.body.classList.contains('dm-board-open'))refresh()},60000);return()=>{active=false;window.removeEventListener('divine:homepage-updated',refresh);window.clearInterval(timer)}},[]);

 useEffect(()=>{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;const nodes=document.querySelectorAll('.reveal');const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('revealed');observer.unobserve(e.target)}}),{threshold:.08,rootMargin:'0px 0px -25px 0px'});nodes.forEach(n=>observer.observe(n));return()=>observer.disconnect()},[tab,query,items,theme]);

 const tracks=items.filter(i=>i.type==='Listen'),currentTrack=tracks[0];
 useEffect(()=>{const ended=()=>setSelected(null);window.addEventListener('divine:session-ended',ended);return()=>window.removeEventListener('divine:session-ended',ended)},[]);
 const openItem=item=>{artistReturn.current=artist?'/artists/'+artist.slug:null;if(item.avideoId&&location.pathname!=='/watch/'+item.avideoId)history.pushState(null,'','/watch/'+item.avideoId);setSelected(item)};
 const closeItem=()=>{setSelected(null);if(location.pathname.startsWith('/watch/'))history.pushState(null,'',artistReturn.current||'/')};
 const creators=[...new Set(items.filter(i=>i.creator).map(i=>i.creator))].filter(name=>!['t-dubb-o','planet derrty','planet dirty'].includes(name.trim().toLowerCase())).sort();
 const featured=items.find(i=>i.avideoId&&i.type==='Watch')||items.find(i=>i.videoUrl||i.watchUrl);
 const visible=(tab==='Discover'&&!query?spotlightItems(items):items).filter(i=>(tab==='Discover'||tab==='Library'&&saved.includes(i.title)||tab==='Watch'&&i.type==='Watch'||tab==='Listen'&&i.type==='Listen'||tab==='Live'&&i.type==='Live'||tab==='Creators'&&(creatorFilter?i.creator===creatorFilter:Boolean(i.creator)))&&(i.title+' '+i.tag).toLowerCase().includes(query.toLowerCase())).sort((a,b)=>sort==='title'?a.title.localeCompare(b.title):sort==='creator'?(a.creator||'').localeCompare(b.creator||''):0);
 const go=t=>{if(['Live','Categories','Library'].includes(t)){workspace(({Live:'live',Categories:'categories',Library:'playlists'})[t]);return}setArtistSlug(null);artistReturn.current=null;const creators=t==='Creators';history.pushState(null,'',(discoveryRoutes[t]||'/')+(!creators&&layout==='grid'?'?view=grid':''));window.scrollTo({top:0,behavior:'instant'});setQuery('');if(creators){setLayout('rows');setSort('newest')}setCreatorFilter(null);setTab(t);setMenu(false);setSelected(null)};
 useEffect(()=>{
  const sync=()=>{const match=location.pathname.match(/^\/watch\/(\d+)$/);
   if(!match){const routed=discoveryTab(location.pathname);if(routed)setTab(routed);const target=artistFromPath(location.pathname);setArtistSlug(target?.slug||null);if(discoveryTab(location.pathname)||target){setSelected(null);routeHandled.current=null;}return;}
   const id=Number(match[1]);if(routeHandled.current===id)return;routeHandled.current=id;
   const item=items.find(i=>Number(i.avideoId)===id);
   openItem(item||{id,avideoId:id,title:'Divine Media',type:'Watch',img:'/placeholder.svg'});
  };
  sync();const pop=()=>{setLayout(new URLSearchParams(location.search).get('view')==='grid'?'grid':'rows');routeHandled.current=null;sync()};window.addEventListener('popstate',pop);
  return()=>window.removeEventListener('popstate',pop);
 },[items,artistSlug]);
 useEffect(()=>{applyRouteMetadata(location.pathname)},[tab,artistSlug,selected]);
 const isSaved=item=>item?.avideoId?(favoriteIds||[]).includes(Number(item.avideoId)):saved.includes(item?.title);
 const toggle=t=>{const item=items.find(i=>i.title===t);if(item?.avideoId){toggleFavorite(item.avideoId).catch(()=>workspace('favorites'));return}setSaved(v=>v.includes(t)?v.filter(x=>x!==t):[...v,t])};

 return <div className={"app "+(coldBlack?"cold-black ":(!artist?"cozy-creative ":""))+(backstage?"backstage ":"")+(cinema?"dm-cinema ":"")+(sidebarCollapsed?"sidebar-collapsed":"")}>
 {!coldBlack&&<aside className={'sidebar '+(menu?'open':'')}>
 <a className="dm-sidebar-logo" href="/" aria-label="Divine Media home"><img src="/icons/divine-logo.svg" alt=""/></a>

 <button className="sidebar-toggle" type="button" onClick={()=>setSidebarCollapsed(v=>!v)} aria-label={sidebarCollapsed?"Expand sidebar":"Collapse sidebar"} title={sidebarCollapsed?"Expand sidebar":"Collapse sidebar"}>{sidebarCollapsed?<PanelLeftOpen size={19}/>:<PanelLeftClose size={19}/>}</button><div className="side-label">EXPLORE</div><nav>{links.map(([name,Icon])=>name==='Creators'?<a key={name} className={'nav-link '+(tab===name?'active':'')} href='/creators' title='Creators' aria-label='Creators'><Icon size={19}/><span className='nav-text'>Creators</span></a>:<button key={name} className={'nav-link '+(tab===name?'active':'')} onClick={()=>go(name)} title={name} aria-label={name}><Icon size={19}/><span className="nav-text">{name}</span>{name==='Live'&&<span className="live-dot"/>}</button>)}</nav>

 </aside>}
 <div className="content">
 <a className="skip-content" href={artist?"#artist-releases":"#discover-grid"}>Skip to titles</a>
 <SiteHeader theme={theme} onTheme={changeTheme} query={query} setQuery={setQuery}/>
 {artist?<React.Suspense fallback={<main className="dm-artist-page"><p role="status">Loading artist…</p></main>}><ArtistChannel artist={artist} items={items} onOpen={openItem} onBack={()=>{go('Creators');window.scrollTo({top:0,behavior:'instant'})}}/></React.Suspense>:<>
 {signal&&tab==='Discover'&&!query&&<SignalHero featured={featured} onOpen={openItem} onWatch={()=>featured?openItem(featured):go('Watch')} onListen={()=>go('Listen')}/>}
 {coldBlack&&!backstage&&!signal&&tab==='Discover'&&!query&&<ColdBlackHero onWatch={()=>featured?openItem(featured):go('Watch')} onListen={()=>go('Listen')} suspended={Boolean(selected)}/>}
 {((backstage||!coldBlack)&&tab==='Discover'&&!query)&&<SpotlightHero items={items} onOpen={openItem} suspended={Boolean(selected)}/>}
 {tab==='Watch'&&!query&&<section className="experience-banner watch-banner"><img className="banner-parallax" src={photos.film} alt="" /><div className="experience-copy"><div className="eyebrow small">DIVINE MEDIA / CINEMA</div><h1>Watch beyond<br/><em>the ordinary.</em></h1><p>Independent films, performances and stories with a perspective of their own.</p><button className="primary" onClick={()=>openItem(items.find(i=>i.type==='Watch')||items[0])}><Play size={16}/> Explore featured film</button></div></section>}
 {tab==='Listen'&&!query&&<section className="experience-banner listen-banner"><img className="banner-parallax" src={photos.sound} alt="" /><div className="experience-copy"><div className="eyebrow small">DIVINE MEDIA / SOUND</div><h1>Stay for<br/><em>the sound.</em></h1><p>Music, conversations and audio from independent voices.</p><button className="primary" onClick={()=>currentTrack&&openItem(currentTrack)} disabled={!currentTrack}><Headphones size={16}/> Open listening room</button></div></section>}
 <main><InstallApp prominent/>{rosterPreviewEnabled&&Number(session?.user?.id)===1&&tab==='Creators'&&<a className='native-channel-link' href='/creator-preview'>Preview creator roster <ArrowUpRight size={16}/></a>}{tab==='Creators'&&!query&&<section className="creator-directory reveal"><div className="eyebrow small">THE PEOPLE BEHIND THE STORIES</div><h1>Meet the <em>creators.</em></h1><p>Explore artists, channels and playlists on Divine Media.</p>{<FeaturedArtistCard artist={{...divineCreator,name:'Divine Creative Group'}} eyebrow="FEATURED CREATOR" action="Explore creator"/>}{featuredArtists.filter(profile=>profile.slug!=='t-dubb-o').map(profile=><FeaturedArtistCard key={profile.slug} artist={profile} onOpen={openArtist}/>)}{listedChannels.filter(profile=>profile.directoryListed!==false).map(profile=><FeaturedArtistCard key={profile.slug} artist={profile} eyebrow="FEATURED CHANNEL" action="Explore channel"/>)}<div className="creator-chips"><button className={!creatorFilter?'selected':''} onClick={()=>setCreatorFilter(null)}>All creators</button>{creators.map(name=><button key={name} className={creatorFilter===name?'selected':''} onClick={()=>setCreatorFilter(name)}>{name}<span>{items.filter(i=>i.creator===name).length} videos</span></button>)}<button className="native-channel-link" onClick={()=>workspace('channels')}>All channels <ArrowUpRight size={15}/></button></div>{!creators.length&&<p>Creator channels appear here as titles are published.</p>}</section>}<div className="section-head reveal" id="discover-grid"><div><div className="eyebrow small">HANDPICKED FOR YOU</div><h2>{tab==='Discover'?'The spotlight':tab==='Creators'?(creatorFilter||'Creator videos'):tab==='Library'?'Saved on this device':query?'Search results':tab}</h2></div><div className="section-tools"><div className="dm-layout-picker" role="group" aria-label="Collection view">{[['rows','Gallery rows'],['grid','Grid']].map(([value,label])=><button key={value} aria-pressed={layout===value} onClick={()=>changeLayout(value)}>{label}</button>)}</div>{tab==='Discover'&&session?.user?.permissions?.manageHomepage&&<button className="secondary" onClick={()=>workspace('homepage')}>Manage Spotlight</button>}<label className="media-sort"><span>Sort</span><select aria-label="Sort titles" value={sort} onChange={e=>setSort(e.target.value)}><option value="newest">Newest first</option><option value="title">Title A–Z</option><option value="creator">Creator</option></select></label><span className="section-sub">{visible.length} {visible.length===1?'TITLE':'TITLES'} <ArrowUpRight size={16}/></span></div></div>
 {tab==='Discover'&&!query&&homepagePlaylists.map(list=><section className="dm-native-home-playlist" key={list.id}><h2><a href={list.href}>{list.name}</a></h2><MediaCollection items={list.items} layout="rows" renderItem={item=><article className="media-card" key={item.id}><button className="cover" onClick={()=>openItem(item)}><img src={item.img} alt="" loading="lazy"/></button><h3>{item.title}</h3></article>}/></section>)}{tab==='Library'&&<div className="native-library-note"><span>Saved on this device. Account subscriptions and interactions live with your Divine Media account.</span><button className="account-library-link" onClick={()=>workspace('account')}>Open my account <ArrowUpRight size={15}/></button></div>}{visible.length?<MediaCollection items={visible} layout={layout} renderItem={(item,i)=><article className={"media-card masonry-card reveal"+(item.type==='Listen'?' dm-audio-card':'')} key={item.avideoId||item.watchUrl||item.title+'-'+i} style={{transitionDelay:Math.min(i%4,3)*65+"ms"}}><button className="cover" onClick={()=>openItem(item)} aria-label={'View '+item.title}><img src={item.img} onError={e=>recoverArtwork(e,item)} alt="" loading="lazy" className="media-artwork"/>{item.type==='Listen'&&<span className="dm-audio-tile-label">AUDIO</span>}<span className="play-float"><Play size={22} fill="currentColor"/></span>{i===1&&tab==='Discover'&&<span className="pill">FEATURED</span>}</button><div className="card-meta"><div><span className="card-tag">{item.tag}</span><h3>{item.title}</h3></div><button className={'save '+(isSaved(item)?'is-saved':'')} aria-label={'Save '+item.title} title="Save to account favorites" onClick={()=>toggle(item.title)}><Heart size={19} fill={isSaved(item)?'currentColor':'none'}/></button></div></article>}/>:<div className="empty">Nothing here yet. Try another search or explore Discover.</div>}
 <section className="manifesto reveal"><div><span className="eyebrow small">THE DIVINE MEDIA EXPERIENCE</span><h2>More than content.<br/><em>A connection.</em></h2></div><p>A space where independent creators and curious audiences meet. Discover your next favorite voice, sound, or story.</p><button onClick={()=>go('Creators')}>Explore creators <ArrowUpRight size={18}/></button></section>
 <footer><span>© 2026 DIVINE MEDIA</span><span>INDEPENDENT BY DESIGN.</span><span>{sourceStatus==='sample'?'VISUAL PROTOTYPE · SAMPLE CONTENT':sourceStatus==='avideo'?'DIVINE CATALOG · DM 3.3':'CURATED FEED · REFRESHES EVERY 60 SEC'}</span></footer>
 </main></>}</div>
 {selected&&<MediaBoard item={selected} onClose={closeItem}/>}
 <PlatformWorkspace onOpenItem={openItem} items={items}/></div>
}
// Hosts may serve directory index pages with a trailing slash. Keep browser and app routes canonical.
if(location.pathname!==normalizeRoutePath(location.pathname)){const canonical=new URL(location.href);canonical.pathname=normalizeRoutePath(canonical.pathname);history.replaceState(history.state,'',canonical)}
function RoutedSite(){
 const [current,setCurrent]=useState(()=>location.pathname+location.search+location.hash),path=new URL(current,location.origin).pathname;
 useEffect(()=>{const sync=()=>setCurrent(location.pathname+location.search+location.hash);window.addEventListener('popstate',sync);document.addEventListener('click',handleSiteLink);return()=>{window.removeEventListener('popstate',sync);document.removeEventListener('click',handleSiteLink)}},[]);
 useEffect(()=>{applyRouteMetadata(path);if(!location.hash){window.scrollTo({top:0,behavior:'instant'});return}let id;try{id=decodeURIComponent(location.hash.slice(1))}catch{return}let observer;const scroll=()=>{const node=document.getElementById(id);if(!node)return false;node.scrollIntoView({block:'start',behavior:'instant'});observer?.disconnect();return true};if(scroll())return;observer=new MutationObserver(scroll);observer.observe(document.getElementById('root'),{subtree:true,childList:true});const timer=setTimeout(()=>observer.disconnect(),5000);return()=>{observer.disconnect();clearTimeout(timer)}},[current]);
 return <><SignalBackdrop/>{/^\/playlists\/\d+\/?$/.test(path)?<React.Suspense fallback={<p role='status'>Loading playlist…</p>}><PublicPlaylist/></React.Suspense>:path.replace(/\/$/,'')==='/creators/divinecreative'?<React.Suspense fallback={<p role='status'>Loading creator…</p>}><CreatorLanding/></React.Suspense>:path.replace(/\/$/,'')==='/privacy'?<PrivacyPage/>:path.replace(/\/$/,'')==='/channel/ferguson-justified'?<React.Suspense fallback={<p role='status'>Loading Ferguson Justified…</p>}><LBPhotography content={fergusonJustified}/></React.Suspense>:path.replace(/\/$/,'')==='/channel/lb-photography'?<React.Suspense fallback={<p role='status'>Loading LB Photography…</p>}><LBPhotography/></React.Suspense>:path.replace(/\/$/,'')==='/channel/derrty-djs'?<DerrtyDjs/>:path.replace(/\/$/,'')==='/channel/trife-trizzil'?<React.Suspense fallback={<p role='status'>Loading Trife Trizzil…</p>}><PlanetDerrty channel={trifeTrizzil}/></React.Suspense>:path.startsWith('/articles/')?<React.Suspense fallback={<p role='status'>Loading story…</p>}><EditorialPage/></React.Suspense>:path.replace(/\/$/,'')==='/channel/st-lunatics'?<React.Suspense fallback={<p role='status'>Loading St. Lunatics…</p>}><StLunatics/></React.Suspense>:path.replace(/\/$/,'')==='/channel/derrty-player'?<React.Suspense fallback={<p role='status'>Loading Derrty Player…</p>}><PlanetDerrty channel={derrtyPlayer}/></React.Suspense>:rosterPreviewEnabled&&/^\/creator-preview(?:\/|$)/.test(path)?<React.Suspense fallback={<p role='status'>Loading creator roster…</p>}><CreatorRosterPreview/></React.Suspense>:path.replace(/\/$/,'')==='/channel/start-the-peace'?<React.Suspense fallback={<p role='status'>Loading Start the Peace…</p>}><StartThePeace/></React.Suspense>:managedChannelFromPath(path)||path==='/planet-derrty'||path==='/planet-derrty/'?<React.Suspense fallback={<p role='status'>Loading Planet Derrty…</p>}><PlanetDerrty/></React.Suspense>:path.startsWith('/embed/')?<PublicEmbed/>:<App/>}{!path.startsWith('/embed/')&&<LegalFooter/>}</>;
}
createRoot(document.getElementById('root')).render(<InstallProvider><PlatformProvider><PersistentAudioProvider><RoutedSite/></PersistentAudioProvider></PlatformProvider></InstallProvider>);
