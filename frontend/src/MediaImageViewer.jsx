import PrintAction from './PrintAction.jsx';
import React,{useEffect,useRef,useState} from 'react';
import {X,Share2,ArrowLeft,ArrowUpRight} from './GlassIcons.jsx';
import './media-image-viewer.css';
export default function MediaImageViewer({photo,onClose,onPrevious,onNext,shareUrl}){
 const dialog=useRef(null),[notice,setNotice]=useState('');
 useEffect(()=>{const d=dialog.current;if(!photo){if(d.open)d.close();return}setNotice('');if(!d.open)d.showModal();return()=>{if(d.open)d.close()}},[photo?.id]);
 const share=async()=>{try{if(navigator.share)await navigator.share({title:photo.title,url:shareUrl});else{await navigator.clipboard.writeText(shareUrl);setNotice('Photo page link copied.')}}catch(e){if(e.name!=='AbortError')setNotice('Share this page address: '+shareUrl)}};
 return <dialog ref={dialog} className='dm-image-viewer' aria-label={photo?'View '+photo.title:'Image viewer'} onCancel={e=>{e.preventDefault();onClose()}} onClick={e=>{if(e.target===e.currentTarget)onClose()}} onKeyDown={e=>{if(e.key==='ArrowLeft'){e.preventDefault();onPrevious()}if(e.key==='ArrowRight'){e.preventDefault();onNext()}}}>{photo&&<div className='dm-image-viewer-body'><div className='dm-image-viewer-toolbar'><span>{photo.category||'Divine Media'}</span><PrintAction target={dialog} label="Print image / Save PDF"/><button onClick={share}><Share2 size={18}/>Share photo</button><button aria-label='Close image viewer' onClick={onClose}><X size={22}/></button></div><img src={photo.image} alt={photo.alt||photo.title}/><div className='dm-image-viewer-bottom'><button aria-label='Previous photo' onClick={onPrevious}><ArrowLeft size={20}/></button><p>{photo.alt||photo.title}</p><button aria-label='Next photo' onClick={onNext}><ArrowUpRight size={20}/></button></div><p role='status' className='dm-image-viewer-notice'>{notice}</p></div>}</dialog>
}
