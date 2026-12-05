import test from 'node:test';
import assert from 'node:assert/strict';
import {expectedEditionDate,assessEditions,checkPublicationFreshness} from './check-publication-freshness.mjs';
const record=(date='2026-12-05',revision=1)=>({date,revision,id:`${date}-r${revision}`,status:'published'});
test('New York deadline handles midnight and DST without host timezone',()=>{
 assert.equal(expectedEditionDate(new Date('2026-12-05T14:29:00Z')),'2026-12-04');
 assert.equal(expectedEditionDate(new Date('2026-12-05T14:30:00Z')),'2026-12-05');
 assert.equal(expectedEditionDate(new Date('2026-07-05T13:30:00Z')),'2026-07-05');
 assert.equal(expectedEditionDate(new Date('2027-01-01T05:10:00Z')),'2026-12-31');
});
test('stale, future, empty and malformed edition records fail; latest revision wins',()=>{
 assert.equal(assessEditions([record()], '2026-12-05').ok,true);
 for(const input of [[],{},[record('2026-12-04')],[record('2026-12-06')],[record('2026-02-31')],[{...record(),id:'wrong'}]])assert.equal(assessEditions(input,'2026-12-05').ok,false);
 assert.equal(assessEditions([record(),record('2026-12-05',2)],'2026-12-05').edition,'2026-12-05-r2');
});
test('both domains must agree and transport failures cannot become success',async()=>{
 const now=new Date('2026-12-05T15:00:00Z');
 const reply=r=>Response.json(r);
 assert.equal((await checkPublicationFreshness({now,fetcher:async()=>reply([record()])})).ok,true);
 let i=0;assert.equal((await checkPublicationFreshness({now,fetcher:async()=>reply([record('2026-12-05',++i)])})).ok,false);
 for(const fetcher of [async()=>{throw Error('offline');},async()=>new Response('html'),async()=>new Response('{}',{status:503}),async()=>Response.json([record()],{headers:{'content-length':'8000001'}})])assert.equal((await checkPublicationFreshness({now,fetcher})).ok,false);
});

test('an early current-day issue is accepted before the deadline',async()=>{const result=await checkPublicationFreshness({now:new Date('2026-12-05T06:00:00Z'),fetcher:async()=>Response.json([record()])});assert.equal(result.ok,true);});
