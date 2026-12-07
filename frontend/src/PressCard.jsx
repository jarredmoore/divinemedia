import {recoverPressImage} from './editorial.mjs';
import React from 'react';import {ArrowUpRight} from './GlassIcons.jsx';import './editorial.css';
export default function PressCard({story}){return <a className='dm-press-card' href={'/articles/'+story.slug}><img src={story.image} alt={story.imageAlt} loading='lazy' onError={e=>recoverPressImage(e,story)}/><div><span>{story.eyebrow}</span><h3>{story.title}</h3><p>{story.summary}</p><b>Read the story<ArrowUpRight size={18}/></b></div></a>}
