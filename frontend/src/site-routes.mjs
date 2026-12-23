// Public discovery URLs and authenticated workspace URLs share one route registry.
export const discoveryRoutes={Discover:'/',Watch:'/watch',Listen:'/listen',Creators:'/creators'};
export const normalizeRoutePath=path=>path.replace(/\/+$/,'')||'/';
export const discoveryTab=(path,search='')=>normalizeRoutePath(path)==='/'&&new URLSearchParams(search).get('tab')==='Creators'?'Creators':Object.keys(discoveryRoutes).find(k=>discoveryRoutes[k]===normalizeRoutePath(path))||null;
export const workspaceRoutes={catalogIntake:'/creator/catalog',homepage:'/creator/homepage',shop:'/shop',creator:'/creator',account:'/account',signup:'/signup',recover:'/recover',verify:'/verify-email',videos:'/creator/videos',embed:'/creator/embed',upload:'/creator/upload',queue:'/creator/encoding',studio:'/creator/live',playlists:'/library/playlists',later:'/library/watch-later',favorites:'/library/favorites',notifications:'/notifications',channels:'/channels',categories:'/categories',live:'/live'};
export const publicDiscovery=[{path:'/',name:'Discover',description:'Independent music, films, photography and creative culture.'},{path:'/watch',name:'Watch',description:'Discover films, performances and original video.'},{path:'/listen',name:'Listen',description:'Explore music and audio from independent creators.'},{path:'/creators',name:'Creators',label:'Directory',description:'Explore artists, channels and playlists on Divine Media.'}];

export const workspaceView=path=>Object.entries(workspaceRoutes).find(([,route])=>route===normalizeRoutePath(path))?.[0]||null;
