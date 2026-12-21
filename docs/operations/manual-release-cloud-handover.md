# Manual website release to daily cloud handover

The December 5 website release is newer than the paused cloud ledger's November
13 checkpoint. Activating the old configuration would reject the live baseline.
This change permits a separately reviewed manual baseline inside the existing
native-owner-gated F33 admission. It does not turn on publication.

The handover binds the existing project/team, deployment, source, edition,
verification receipt, complete public file manifest and previous cloud checkpoint
hash. The activation runner checks both aliases and every public manifest byte
before its one revision-controlled state write. The historical retirement and
cloud checkpoint remain byte-identical. UNKNOWN is not accepted or replayed.

The handover manifest supplies rollback verification until a new cloud release
has its own confirmed private checkpoint. It then stops being used. A manual
issue already published today consumes that publication date and prevents a
duplicate. Historical cloud evidence is still validated before that check.

## Cutover requirements

1. Review and accept the exact implementation digest and this source branch.
2. Read the current private ledger and finished recovery receipt. Prepare the
   exact protected admission, runtime and migration bundles; never use test pins.
3. Verify legacy writers remain disabled and local website publishing is paused.
4. Run the existing native-owner-gated read-only preflight. Complete the separate
   native owner approval for the single admission only after all checks pass.
5. Verify its exact nonce readback. Install that exact resulting admission in
   the daily runtime. Verify a cloud dry run and same-day duplicate protection.
6. A fresh publication must pass stage bytes, both public domains and its private
   checkpoint before reporting autonomous daily publication as verified.

No workflow identities, permission scopes, credentials or social schedules are
changed by this patch. The website publisher does not create social posts or send
email. These services require their own tested cloud handovers.
