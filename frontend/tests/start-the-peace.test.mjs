import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {managedChannelFromPath} from '../src/managed-channels.mjs';
const content=JSON.parse(await readFile(new URL('../src/data/start-the-peace.json',import.meta.url)));
test('Start the Peace snapshot retains source identity and trusted public images',()=>{assert.equal(content.dataset,'production');assert.equal(content.projectId,'uorhvs2f');assert(content.photos.length>0);assert.equal(new Set(content.photos.map(p=>p.id)).size,content.photos.length);for(const p of content.photos){assert(!p.id.startsWith('drafts.'));assert.equal(new URL(p.image).hostname,'cdn.sanity.io');assert(p.alt)}});
test('review presentation does not imply a native identity or playback grant',()=>{const c=managedChannelFromPath('/channel/start-the-peace/');assert.equal(c.nativeUserId,null);assert.equal(c.status,'presentation-review');assert(!c.recordIds);assert.equal(managedChannelFromPath('/channel/start-the-peace/private'),null)});
