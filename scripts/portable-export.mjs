import { readdir, readFile, mkdir, writeFile, rm, copyFile } from 'node:fs/promises';
import path from 'node:path';
import { readCommunityArchive } from './lib/community-archive.mjs';
import { applySiteSeo, buildSeoSitemaps } from './lib/site-seo.mjs';
import { routineDataRecord } from './lib/ltc-routine-data.mjs';
import { publicEditions, excludedPublicationPath } from './lib/ltc-public-editions.mjs';
import { createHash } from 'node:crypto';
const source = path.resolve('out'), target = path.resolve('dist');
const exclusions = JSON.parse(await readFile('config/ltc-publication-exclusions.json', 'utf8'));
const editions = publicEditions(JSON.parse(await readFile('content/ltc/index.json', 'utf8')), exclusions);
for (const record of exclusions.editions) {
 const bytes = await readFile(`content/ltc/${record.id}.json`);
 if (createHash('sha256').update(bytes).digest('hex') !== record.editionSha256) throw Error('excluded_edition_bytes_changed');
}
const seoPages = [];
await rm(target, { recursive: true, force: true });
async function walk(directory) {
 for (const entry of await readdir(directory, {withFileTypes:true})) {
  const input=path.join(directory,entry.name), relative=path.relative(source,input), output=path.join(target,relative);
  if(excludedPublicationPath(relative.split(path.sep).join('/'),exclusions,editions)) continue;
  if(relative==='conversations/specials/litecoin-at-15') continue;
  if(entry.isDirectory()) { await walk(input); continue; }
  const publicExtras=['magazine/lunar-digital-assets/revision-1.html','magazine/privacy-is-a-choice/revision-1.html','magazine/litecoin-to-the-moon/revision-4.json','magazine/litecoin-to-the-moon/revision-3.json','magazine/ecosystem-special-20261116/LTC-Ecosystem-Special-2026-11-16-v1.0.pdf','data/market-checkpoint-20261116.json','magazine/daily/LTC-2026-11-16-v1.0.pdf','magazine/daily/LTC-2026-11-15-v1.0.pdf','magazine/litecoin-to-the-moon/revision-1.json','magazine/litecoin-to-the-moon/revision-2.json','data/litecoin-distribution-20261011.json','data/litecoin-distribution-20261013.json','data/ltc-snapshot.json','data/community-auth.json','scripts/community.js','scripts/auth.js','scripts/learning.js','scripts/copy-address.js','scripts/ecosystem-help.js','scripts/open-money.js','scripts/timechain-live.js','scripts/market-live.js','scripts/register-live.js','scripts/morpho-live.js','conversations/feed.xml','conversations/daily.xml','conversations/newsletter.xml','magazine/LTC-2026-10-02-design-review.pdf','magazine/litecoin-15/Litecoin-at-15-84-page-advance-edition.pdf','magazine/proof-of-birthday/Proof-of-Birthday-LTC-84-pages-r3.pdf','magazine/proof-of-birthday/fonts/OFL.txt'];
  if(relative==='magazine/litecoin-15/Litecoin-at-15-84-page-advance-edition.pdf') continue;
  const dailyGraphicMetadata = entry.name === 'graphic.json' && routineDataRecord(`public/${relative}`)?.kind === 'graphic';
  if(!/\.(html|css|svg|png|jpg|jpeg|webp|ico|woff2?|ttf)$/.test(entry.name) && !publicExtras.includes(relative) && !/^data\/litecoin-distribution-\d{8}\.json$/.test(relative) && !/^toolkits\/[a-z0-9-]+\.(md|txt)$/.test(relative) && !dailyGraphicMetadata) continue;
  await mkdir(path.dirname(output),{recursive:true});
  if(entry.name.endsWith('.html')) {
   let html=await readFile(input,'utf8');
   // Keep native static navigation. Only explicitly reviewed progressive enhancements ship.
   html=html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'')
    .replace(/<link\b(?=[^>]*\bas="script")[^>]*>/gi,'');
   // Discard framework/arbitrary scripts first; recreate only our controlled,
   // escaped JSON-LD data alongside canonical metadata for the final artifact.
   const seo = applySiteSeo(html, relative.split(path.sep).join('/'), { editions });
   html = seo.html; seoPages.push(seo.model);
   const scripts=[];
   if(/\bdata-open-money="(?:learning|timechain|finance)"/.test(html)) scripts.push('open-money');
   if(html.includes('data-live-timechain="true"')) scripts.push('timechain-live');
   if(html.includes('data-live-market="true"')) scripts.push('market-live');
   if(html.includes('data-register-live="true"')) scripts.push('register-live');
   if(html.includes('data-live-morpho="true"')) scripts.push('morpho-live');
   if(/\bdata-community="/.test(html)) scripts.push('community');
   if(/\bdata-community-auth="/.test(html)) scripts.push('auth');
   if(/\bdata-learning-(?:progress|hub|lab)(?:=|\s|>)/.test(html)) scripts.push('learning');
   if(/\bdata-address-copy(?:=|\s|>)/.test(html)) scripts.push('copy-address');
   if(/\bdata-ecosystem-help(?:=|\s|>)/.test(html)) scripts.push('ecosystem-help');
   html=html.replace('</body>',scripts.map(name=>`<script src="/scripts/${name}.js" defer></script>`).join('')+'</body>');
   html=html.replace(/\b(href|src)="(\/[^"\s]*)"/g,(match,attribute,url)=>{
    if(url.startsWith('//')) return match;
    const parsed=new URL(url,'https://export.invalid');
    // Some IPFS gateways list nested directories instead of serving their index.
    const pathname=decodeURIComponent(parsed.pathname);
    const destination=pathname.endsWith('/')?path.join(pathname,'index.html'):pathname;
    const local=path.relative(path.dirname(input),path.join(source,destination))||'.';
    return `${attribute}="${local}${parsed.search}${parsed.hash}"`;
   });
   await writeFile(output,html);
  } else if(entry.name.endsWith('.css')) {
   const css=(await readFile(input,'utf8')).replace(/url\((['"]?)(\/(?!\/)[^)'"]+)\1\)/g,(_,quote,url)=>{
    const local=path.relative(path.dirname(input),path.join(source,url));
    return `url(${quote}${local}${quote})`;
   });
   await writeFile(output,css);
  } else await copyFile(input,output);
 }
}
await walk(source);
// Retired special routes lead to the replacement, including old numbered-page bookmarks.
for(const suffix of ['',...Array.from({length:84},(_,i)=>`${i+1}/`)]) {
 const directory=path.join(target,'conversations/specials/litecoin-at-15',suffix);
 await mkdir(directory,{recursive:true});
 const next=path.relative(directory,path.join(target,'conversations/specials/proof-of-birthday/index.html'));
 const retired = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=${next}"><title>Proof of Birthday · New edition</title></head><body><main><h1>The new edition is ready.</h1><p>The earlier design has been replaced.</p><a href="${next}">Open Proof of Birthday and its complete index →</a></main></body></html>`;
 const seo = applySiteSeo(retired, path.relative(target,path.join(directory,'index.html')).split(path.sep).join('/'), { editions });
 seoPages.push(seo.model);
 await writeFile(path.join(directory,'index.html'),seo.html);
}
await mkdir(path.join(target,'data/ltc-editions'),{recursive:true});
await writeFile(path.join(target,'data/ltc-editions/index.json'),JSON.stringify(editions,null,2)+'\n');
for(const edition of editions) await copyFile(path.join('content/ltc',edition.id+'.json'),path.join(target,'data/ltc-editions',edition.id+'.json'));
await mkdir(path.join(target,'data/ltc-community'),{recursive:true});
for (const record of readCommunityArchive('content/ltc-community/archive')) {
 await copyFile(`content/ltc-community/archive/${record.id}.json`,path.join(target,`data/ltc-community/${record.id}.json`));
}
// Canonical URLs use the two public brands; reading links remain portable.
for (const [filename, text] of Object.entries(buildSeoSitemaps(seoPages))) await writeFile(path.join(target, filename), text);
await copyFile('LICENSE',path.join(target,'LICENSE.txt'));
await copyFile('NOTICE',path.join(target,'NOTICE.txt'));
console.log('Portable static release generated in dist/; allowlisted local enhancements, no application server.');

// Owner-requested October 6 extra has its own record; daily records remain immutable.
await mkdir(path.join(target,'data/ltc-extras'),{recursive:true});
await copyFile('content/ltc-extras/2026-10-06-delorean-r1.json',path.join(target,'data/ltc-extras/2026-10-06-delorean-r1.json'));

await copyFile('content/ltc-extras/2026-10-06-delorean-r2.json',path.join(target,'data/ltc-extras/2026-10-06-delorean-r2.json'));

// Add a reading path around standalone issues while preserving original anchors.
for (const slug of ['litecoin-on-canton','litecoin-quantum','one-output-not-an-upgrade','privacy-is-a-choice','lunar-digital-assets']) {
 const file = path.join(target,'conversations/specials',slug,'index.html');
 const html = await readFile(file,'utf8');
 const nav = '<nav data-sitewide-journey aria-label="More from LTC Magazine" style="background:#101d31;color:#fff;padding:2rem 6%;display:flex;flex-wrap:wrap;gap:1.3rem;position:static"><strong>Beyond this issue</strong>' +
 [['specials/litecoin-on-canton','Litecoin on Canton'],['specials/2026-11-16-ecosystem','One family, many frontiers'],['specials/litecoin-to-the-moon','Litecoin to the Moon'],['start','Open the learning library'],['archive','Archived editions keep their original dates']].filter(([route])=>route!=='specials/'+slug).map(([route,label])=>'<a style="color:#ffc078" href="../../'+route+'/index.html">'+label+'</a>').join('')+'</nav>';
 await writeFile(file,html.replace('<main','<div id="main-content"><main').replace('</main>','</main></div>').replace('</body>',nav+'</body>'));
}
