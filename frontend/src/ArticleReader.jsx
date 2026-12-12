import React from 'react';
import {publicText} from './public-profile.mjs';
export default function ArticleReader({item}){
 const paragraphs=publicText(item.description||'').split(/\n+/).filter(Boolean);
 return <article className="dm-native-article"><p className="eyebrow">ARTICLE / {item.creator}</p><h1>{item.title}</h1>{paragraphs.map((text,i)=><p key={i}>{text.split(/(https:\/\/[^\s<>"']+)/g).map((part,n)=>{if(!part.startsWith('https://'))return part;try{let href=part.replace(/[.,;]+$/,'');while(href.endsWith(')')&&(href.match(/\)/g)||[]).length>(href.match(/\(/g)||[]).length)href=href.slice(0,-1);const suffix=part.slice(href.length),url=new URL(href);if(url.username||url.password)return part;return <React.Fragment key={n}><a href={url.href} target="_blank" rel="noopener noreferrer">{href}</a>{suffix}</React.Fragment>}catch{return part}})}</p>)}</article>;
}
