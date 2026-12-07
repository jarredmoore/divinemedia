import React,{useEffect} from 'react';
import {privacyMarkup} from './privacy.mjs';
import './privacy.css';
export default function PrivacyPage(){useEffect(()=>{document.title='Privacy & Rights | Divine Media'},[]);return <main dangerouslySetInnerHTML={{__html:privacyMarkup()}}/>}
