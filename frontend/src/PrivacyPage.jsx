import SiteHeader from './SiteHeader.jsx';
import React,{useEffect} from 'react';
import {privacyMarkup} from './privacy.mjs';
import './privacy.css';
export default function PrivacyPage(){useEffect(()=>{document.title='Privacy & Rights | Divine Media'},[]);return <><SiteHeader/><main className="dm-privacy-host" dangerouslySetInnerHTML={{__html:privacyMarkup()}}/></>}
