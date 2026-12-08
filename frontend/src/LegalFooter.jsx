import React from 'react';
import './privacy.css';
export function PrivacyLink(){return <a className="dm-privacy-link" href="/privacy" target="_blank" rel="noopener">Privacy & Rights</a>}
export default function LegalFooter(){return <footer className="dm-legal-footer"><span>Divine Creative Group · Divine Media</span><PrivacyLink/><a className="dm-privacy-link" href="/sitemap.xml">Sitemap</a></footer>}
