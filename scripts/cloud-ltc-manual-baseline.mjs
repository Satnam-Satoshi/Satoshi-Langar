import { createHash } from 'node:crypto';

const hash = value => createHash('sha256').update(JSON.stringify(value)).digest('hex');
const check = (value, code) => { if (!value) throw Error(`manual_baseline_${code}`); };
const digest = value => /^[a-f0-9]{64}$/.test(value ?? '');

// This is an explicit, protected handover record, never a replacement for the
// historical cloud checkpoint. The native owner admission verifies its live
// deployment and every public manifest byte before the record enters the ledger.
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
  check(Array.isArray(value.manifest) && value.manifest.length > 0 && value.manifest.length <= 10000 &&
    value.manifest.every(row => typeof row.file === 'string' && row.file.length > 0 &&
      !row.file.startsWith('/') && !row.file.includes('\\') && !row.file.split('/').some(p => p === '..' || p === '.' || p === '') &&
      digest(row.sha256)) && new Set(value.manifest.map(row => row.file)).size === value.manifest.length &&
    value.manifest.some(row => row.file === `conversations/editions/${value.editionId}/index.html`) &&
    hash(value.manifest) === value.manifestSha256, 'manifest');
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
