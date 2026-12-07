import React,{useEffect} from 'react';
import {privacyMarkup} from './privacy.mjs';
import './privacy.css';
export default function PrivacyPage(){useEffect(()=>{document.title='Privacy & Rights | Divine Media'},[]);return <main className="dm-privacy-host" dangerouslySetInnerHTML={{__html:privacyMarkup()}}/>}
