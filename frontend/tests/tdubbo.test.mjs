import test from 'node:test';
import assert from 'node:assert/strict';
import {artistFromPath} from '../src/artists.mjs';
import {readFileSync} from 'node:fs';
test('T-Dubb-O has one managed identity and no inferred public audio or native account',()=>{
 const artist=artistFromPath('/artists/t-dubb-o');
 assert.equal(artist.name,'T-Dubb-O');assert.equal(artist.nativeUserId,null);assert.deepEqual(artist.releases,[]);assert.equal(artist.memberOf,undefined);
 const roster=JSON.parse(readFileSync(new URL('../netlify/functions/_creator-roster.json',import.meta.url)));
 const matches=roster.filter(r=>r.slug==='tdubbo');assert.equal(matches.length,1);assert.equal(matches[0].publicProfileHref,'/artists/t-dubb-o');
 assert.ok(readFileSync(new URL('../public'+artist.socialImage,import.meta.url)).length>1000);
});
