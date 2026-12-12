import React from 'react';
import PrintAction from './PrintAction.jsx';
import DisplayControls from './DisplayControls.jsx';
export default function FilePreview({asset,title}){
 let url;try{url=new URL(asset.url);if(url.origin!=='https://media.divinemedia.us'||url.username||url.password||!url.pathname.startsWith('/videos/')||!['image','document'].includes(asset.kind))throw Error();}catch{return <p role="alert">This file preview is unavailable.</p>}
 return <div className="dm-player dm-file-preview">{asset.kind==='image'?<img src={url.href} alt={title}/>:<object data={url.href} type="application/pdf" aria-label={title}><p>This browser cannot display the PDF inline. Use a browser with a built-in PDF viewer to read and print its pages.</p></object>}<div className="dm-player-toolbar"><span className="dm-player-brand">DIVINE MEDIA</span><PrintAction label="Print record / Save PDF"/><DisplayControls/></div>{asset.kind==='document'&&<p className="dm-provider-note">Use the PDF toolbar to print document pages or save a PDF copy. Print record captures the page details.</p>}</div>;
}
