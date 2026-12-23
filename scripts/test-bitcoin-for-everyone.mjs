import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import test from 'node:test';
const html=await readFile('dist/bitcoin/index.html','utf8');
const home=await readFile('dist/index.html','utf8');
const start=await readFile('dist/conversations/start/index.html','utf8');
const school=await readFile('dist/sikh-bitcoin/index.html','utf8');
const main=html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1]??'';
test('Bitcoin lesson is a canonical, crawlable, guest-accessible route',()=>{
  assert.match(html,/<link rel="canonical" href="https:\/\/satnamsatoshi\.com\/bitcoin\/"/);
  assert.match(main,/No sign-in, no wallet, no purchase/);
  assert.match(main,/100,000,000 sats/);
  assert.match(main,/680 sats/);
  assert.match(main,/Exchange account/);
  assert.match(main,/Self-custody wallet/);
  assert.match(main,/Price[s]? can change sharply|Prices can change sharply/);
  assert.match(main,/Never share recovery words/);
  assert.match(main,/personal messaging pilot is not yet available/);
  assert.doesNotMatch(main,/<(?:form|iframe|script)\b|\b(?:bitcoin|lightning):/i);
});
test('all local anchor steps resolve, quiz works without scripting, and share links are not payments',()=>{
  for(const [,fragment] of main.matchAll(/href="(?:index\.html)?#([^"#]+)"/g)) assert.match(main,new RegExp('id="'+fragment+'"'));
  assert.ok((main.match(/<details\b/g)||[]).length>=4);
  assert.match(main,/learn-qr\.svg/);
  assert.match(main,/webpage QR code, not a payment address/);
  assert.match(main,/https:\/\/satnamsatoshi\.com\/bitcoin\//);
});
test('both existing education pages and site navigation link to the beginner route',()=>{
  assert.match(home,/href="(?:\.\/)?bitcoin\/index\.html"/);
  assert.match(start,/href="\.\.\/\.\.\/bitcoin\/index\.html"/);
  assert.match(school,/href="\.\.\/bitcoin\/index\.html"/);
});
