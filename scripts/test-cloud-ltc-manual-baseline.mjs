import { gzipSync } from 'node:zlib';
import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { validateManualBaseline, activeManualBaseline } from './cloud-ltc-manual-baseline.mjs';
import { dailyPublicationFixture } from './lib/test-daily-publication-fixture.mjs';
import { assertDailyPublicationAvailable, DailyPublicationComplete } from './cloud-ltc-daily-admission.mjs';
import { loadPreviousReleaseManifest } from './cloud-ltc-production.mjs';

const hash = v => createHash('sha256').update(JSON.stringify(v)).digest('hex');
function fixture() {
  const latestRelease = { deployment: 'dpl_old', editionId: '2026-11-13-r1' };
  const manifest = [{file:'conversations/editions/2026-12-05-r1/index.html',sha256:'a'.repeat(64)}];
  const baseline = {schemaVersion:1,kind:'verified-manual-website-release',project:'prj_CtNT3hIs3Fn7QIoPWSHtASoBahrx',team:'team_yc5ZBvCbWT2M7iGyj3vQDOzk',source:'b'.repeat(40),deployment:'dpl_current',editionId:'2026-12-05-r1',verifiedAt:'2026-12-05T17:53:25Z',previousCloudReleaseSha256:hash(latestRelease),receiptSha256:'c'.repeat(64),manifestSha256:hash(manifest),manifest};
  const configuration = {manualBaseline:baseline};
  return {latestRelease,f33FreshAdmission:{configuration,configurationSha256:hash(configuration),unknownAccepted:false,oldGenerationBanned:true}};
}
test('manual baseline is used without rewriting the original cloud checkpoint', async () => {
  const document=fixture(), original=JSON.stringify(document);
  assert.equal(activeManualBaseline(document).deployment,'dpl_current');
  const manifest=await loadPreviousReleaseManifest({state:{inspect:async()=>document},fetchImpl:()=>{throw Error('unexpected provider call');}});
  assert.deepEqual(manifest,document.f33FreshAdmission.configuration.manualBaseline.manifest);
  assert.equal(JSON.stringify(document),original);
});
test('new cloud checkpoint retires the handover override',()=>{
  const document=fixture();document.latestRelease={deployment:'dpl_new'};
  assert.equal(activeManualBaseline(document),null);
});
test('changed protected admission is rejected',()=>{
  const document=fixture();document.f33FreshAdmission.configuration.manualBaseline.deployment='dpl_changed';
  assert.throws(()=>activeManualBaseline(document),/manual_baseline_admission/);
});
test('no handover is inferred from an ordinary ledger',()=>assert.equal(activeManualBaseline({latestRelease:{}}),null));
for (const [name, mutate] of [
  ['wrong project',v=>v.project='another'],
  ['wrong team',v=>v.team='another'],
  ['changed manifest',v=>v.manifest[0].sha256='d'.repeat(64)],
  ['path traversal',v=>{v.manifest[0].file='../secret';v.manifestSha256=hash(v.manifest);}],
  ['duplicate paths',v=>{v.manifest.push({...v.manifest[0]});v.manifestSha256=hash(v.manifest);}],
  ['absent issue',v=>{v.manifest[0].file='index.html';v.manifestSha256=hash(v.manifest);}],
  ['invalid date',v=>v.editionId='2026-02-31-r1'],
  ['unverified receipt',v=>v.receiptSha256=null],
]) test(name+' cannot become a rollback baseline',()=>{
  const value=fixture().f33FreshAdmission.configuration.manualBaseline;mutate(value);
  assert.throws(()=>validateManualBaseline(value));
});

test('manual published date blocks duplicate edition but permits the next date',()=>{
  const document=dailyPublicationFixture(), admission=fixture().f33FreshAdmission;
  admission.configuration.manualBaseline.previousCloudReleaseSha256=hash(document.latestRelease);
  admission.configurationSha256=hash(admission.configuration);document.f33FreshAdmission=admission;
  assert.throws(()=>assertDailyPublicationAvailable(document,'2026-12-05'),DailyPublicationComplete);
  assert.doesNotThrow(()=>assertDailyPublicationAvailable(document,'2026-12-06'));
  assert.throws(()=>assertDailyPublicationAvailable(document,'2026-12-04'),/publication_clock_before_checkpoint/);
  delete document.receipts['summary-fixture'];
  assert.throws(()=>assertDailyPublicationAvailable(document,'2026-12-06'),/daily_checkpoint_invalid/);
});

test('compressed public manifest fits protected settings and decodes identically',async()=>{
 const document=fixture(), admission=document.f33FreshAdmission, value=admission.configuration.manualBaseline, expected=value.manifest;
 value.manifestGzipBase64=gzipSync(JSON.stringify(expected)).toString('base64');delete value.manifest;
 admission.configurationSha256=hash(admission.configuration);
 assert.deepEqual(await loadPreviousReleaseManifest({state:{inspect:async()=>document}}),expected);
 value.manifest=[];assert.throws(()=>validateManualBaseline(value),/manifest_encoding/);
 delete value.manifest;value.manifestGzipBase64='not-gzip';assert.throws(()=>validateManualBaseline(value),/manifest_encoding/);
});
