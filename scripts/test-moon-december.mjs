import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read = path => readFileSync(new URL('../'+path,import.meta.url),'utf8');
test('December revision preserves original evidence and resolves every source reference',()=>{
 const x=JSON.parse(read('content/specials/litecoin-to-the-moon-r5.json'));
 assert.equal(x.researchThrough,'2026-12-05');
 assert.equal(read('content/specials/litecoin-to-the-moon-r4.json'),read('public/magazine/litecoin-to-the-moon/revision-4.json'));
 const ids=new Set(x.sources.map(s=>s.id));assert.equal(ids.size,x.sources.length);
 for(const item of [...x.sections,...x.timeline])for(const id of item.sourceIds)assert.ok(ids.has(id),id);
 for(const source of x.sources)assert.ok(source.checkedAt<=x.researchThrough);
 assert.ok(x.sections.find(s=>s.id==='research-community').paragraphs[0].includes('has now passed'));
});
test('current evidence panel consumes dated distribution instead of fixed historical balances',()=>{
 const s=read('app/components/MoonEvidenceDashboard.tsx');
 assert.ok(s.includes('litecoin-distribution-latest.json'));
 for(const value of ['15908728','532,276,000','15,394,431'])assert.ok(!s.includes(value));
 const d=JSON.parse(read('content/research/litecoin-distribution-latest.json'));
 assert.ok(Math.abs(d.sectors.reduce((n,s)=>n+s.current,0)-d.total)<0.000001);
});
test('current Canton labels reflect the launch without rewriting dated evidence',()=>{
 const dashboard=read('app/components/MoonEvidenceDashboard.tsx');
 const map=read('app/components/MoonRouteMap.tsx');
 const page=read('app/conversations/specials/[slug]/page.tsx');
 for(const content of [dashboard,map]){
  assert.match(content,/Live since December 15/);
  assert.match(content,/bridge credential/);
  assert.doesNotMatch(content,/In build/);
 }
 assert.match(page,/December 15 launch update/);
 assert.match(page,/Pre-launch reporting \(through December 5\)/);
 assert.match(page,/Historical note, superseded by the December 15 launch/);
 assert.match(read('content/specials/litecoin-to-the-moon-r5.json'),/December 5 status check/);
});
