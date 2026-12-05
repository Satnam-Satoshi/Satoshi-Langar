import { pathToFileURL } from 'node:url';
import path from 'node:path';
export const DOMAINS = Object.freeze(['https://satnamsatoshi.com', 'https://ltcmagazine.org']);
export function expectedEditionDate(now = new Date()) {
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-CA', {timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(now).map(p=>[p.type,p.value]));
  const date = `${parts.year}-${parts.month}-${parts.day}`;
  if (+parts.hour * 60 + +parts.minute >= 570) return date;
  return new Date(Date.parse(`${date}T12:00:00Z`) - 86400000).toISOString().slice(0,10);
}
export function assessEditions(records, expected, latestAllowed = expected) {
  if (!Array.isArray(records) || !records.length) return {ok:false,reason:'missing_editions'};
  const valid = records.filter(r => r && r.status === 'published' && /^\d{4}-\d{2}-\d{2}$/.test(r.date) && Number.isFinite(Date.parse(`${r.date}T12:00:00Z`)) && new Date(`${r.date}T12:00:00Z`).toISOString().slice(0,10) === r.date && Number.isInteger(r.revision) && r.revision > 0 && r.id === `${r.date}-r${r.revision}`);
  if (valid.length !== records.length) return {ok:false,reason:'invalid_edition_index'};
  const latest = [...valid].sort((a,b)=>b.date.localeCompare(a.date)||b.revision-a.revision)[0];
  const current = latest.date >= expected && latest.date <= latestAllowed;
  return {ok:current,reason:current?'current':latest.date < expected?'overdue':'unexpected_future_edition',edition:latest.id,date:latest.date};
}
export async function checkPublicationFreshness({fetcher=fetch,now=new Date()}={}) {
  const expected = expectedEditionDate(now);
  const today = new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).format(now);
  const domains = await Promise.all(DOMAINS.map(async domain => {
    try {
      const response = await fetcher(`${domain}/data/ltc-editions/index.json`, {redirect:'error',signal:AbortSignal.timeout(15000),headers:{Accept:'application/json','Cache-Control':'no-cache'}});
      if (!response.ok || response.redirected || !response.headers.get('content-type')?.includes('application/json') || !response.body || Number(response.headers.get('content-length')||0)>8000000) throw Error('invalid_response');
      let size=0;const chunks=[];
      for await(const chunk of response.body){size+=chunk.byteLength;if(size>8000000)throw Error('response_too_large');chunks.push(chunk);}
      return {domain,...assessEditions(JSON.parse(Buffer.concat(chunks).toString('utf8')),expected,today)};
    } catch { return {domain,ok:false,reason:'unavailable_or_invalid_response'}; }
  }));
  const sameEdition = domains.every(r=>r.edition && r.edition === domains[0].edition);
  return {checkedAt:now.toISOString(),expectedDate:expected,deadline:'09:30 America/New_York',ok:domains.every(r=>r.ok)&&sameEdition,sameEdition,domains};
}
if(process.argv[1] && import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href){
 const result=await checkPublicationFreshness();console.log(JSON.stringify(result,null,2));if(!result.ok)process.exitCode=1;
}
