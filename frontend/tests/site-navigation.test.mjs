import test from 'node:test';import assert from 'node:assert/strict';import {isClientPage} from '../src/site-navigation.mjs';
test('continuous navigation includes app pages but leaves backend and binary URLs to the browser',()=>{
 for(const url of ['/','/creators','/channel/st-lunatics/','/artists/murphy-lee','/playlists/129','/watch/15','/creator/catalog','/privacy'])assert.equal(isClientPage(url),true,url);
 for(const url of ['/api/platform/session','/objects/login.json.php','/plugins','/assets/app.js','/audio-previews/check.mp3','/artists/murphy-lee/header.webp','/embed/15'])assert.equal(isClientPage(url),false,url);
});
