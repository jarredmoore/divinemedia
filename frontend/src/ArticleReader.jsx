import React from 'react';
import {publicText} from './public-profile.mjs';
export default function ArticleReader({item}){
 const paragraphs=publicText(item.description||'').split(/\n+/).filter(Boolean);
 return <article className="dm-native-article"><p className="eyebrow">ARTICLE / {item.creator}</p><h1>{item.title}</h1>{paragraphs.map((text,i)=><p key={i}>{text.split(/(https:\/\/[^\s<>"']+)/g).map((part,n)=>{if(!part.startsWith('https://'))return part;try{const url=new URL(part);if(url.username||url.password)return part;return <a key={n} href={url.href} target="_blank" rel="noopener noreferrer">{part}</a>}catch{return part}})}</p>)}</article>;
}
