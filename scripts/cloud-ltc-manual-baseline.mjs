import { createHash } from 'node:crypto';
import { gunzipSync } from 'node:zlib';

const hash = value => createHash('sha256').update(JSON.stringify(value)).digest('hex');
const check = (value, code) => { if (!value) throw Error(`manual_baseline_${code}`); };
const digest = value => /^[a-f0-9]{64}$/.test(value ?? '');

// This is an explicit, protected handover record, never a replacement for the
// historical cloud checkpoint. The native owner admission verifies its live
// deployment and every public manifest byte before the record enters the ledger.
export function manualBaselineManifest(value) {
  check(Boolean(value?.manifest) !== Boolean(value?.manifestGzipBase64), 'manifest_encoding');
  if (value.manifest) return value.manifest;
  check(typeof value.manifestGzipBase64 === 'string' && value.manifestGzipBase64.length <= 60000 && /^[A-Za-z0-9+/]+={0,2}$/.test(value.manifestGzipBase64), 'manifest_encoding');
  try { return JSON.parse(gunzipSync(Buffer.from(value.manifestGzipBase64, 'base64'), {maxOutputLength: 2000000}).toString('utf8')); }
  catch { throw Error('manual_baseline_manifest_encoding'); }
}

export function validateManualBaseline(value) {
  check(value?.schemaVersion === 1 && value.kind === 'verified-manual-website-release' &&
    value.project === 'prj_CtNT3hIs3Fn7QIoPWSHtASoBahrx' &&
    value.team === 'team_yc5ZBvCbWT2M7iGyj3vQDOzk' &&
    /^[a-f0-9]{40}$/.test(value.source ?? '') && /^dpl_[A-Za-z0-9]+$/.test(value.deployment ?? '') &&
    /^\d{4}-\d{2}-\d{2}-r[1-9]\d?$/.test(value.editionId ?? '') &&
    Number.isFinite(Date.parse(value.verifiedAt)) &&
    ['previousCloudReleaseSha256', 'receiptSha256', 'manifestSha256'].every(key => digest(value[key])), 'invalid');
  const date = value.editionId.slice(0, 10);
  check(new Date(`${date}T00:00:00Z`).toISOString().slice(0, 10) === date, 'date');
  const manifest = manualBaselineManifest(value);
  check(Array.isArray(manifest) && manifest.length > 0 && manifest.length <= 10000 &&
    manifest.every(row => typeof row.file === 'string' && row.file.length > 0 &&
      !row.file.startsWith('/') && !row.file.includes('\\') && !row.file.split('/').some(p => p === '..' || p === '.' || p === '') &&
      digest(row.sha256)) && new Set(manifest.map(row => row.file)).size === manifest.length &&
    manifest.some(row => row.file === `conversations/editions/${value.editionId}/index.html`) &&
    hash(manifest) === value.manifestSha256, 'manifest');
  return value;
}

export function activeManualBaseline(document) {
  const admission = document.f33FreshAdmission;
  const baseline = admission?.configuration?.manualBaseline;
  if (!baseline) return null;
  check(admission.configurationSha256 === hash(admission.configuration) &&
    admission.unknownAccepted === false && admission.oldGenerationBanned === true, 'admission');
  validateManualBaseline(baseline);
  // Once a new cloud release has its own verified checkpoint, normal restore
  // takes over. The handover remains immutable history in the admission record.
  if (hash(document.latestRelease) !== baseline.previousCloudReleaseSha256) return null;
  return baseline;
}
