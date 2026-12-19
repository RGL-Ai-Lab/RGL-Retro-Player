# Validation

18 December 2026. Local tests passed. No production service changed.

```text
TAP version 13
# Subtest: defaults
ok 1 - defaults
  ---
  duration_ms: 4.847834
  ...
# Subtest: clamp
ok 2 - clamp
  ---
  duration_ms: 0.376693
  ...
# Subtest: invalid
ok 3 - invalid
  ---
  duration_ms: 0.346429
  ...
# Subtest: repeat
ok 4 - repeat
  ---
  duration_ms: 0.364346
  ...
# Subtest: end
ok 5 - end
  ---
  duration_ms: 0.49242
  ...
# Subtest: next
ok 6 - next
  ---
  duration_ms: 0.278125
  ...
# Subtest: invalid queue
ok 7 - invalid queue
  ---
  duration_ms: 0.290568
  ...
1..7
# tests 7
# suites 0
# pass 7
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 285.550849

```

Chromium selected and played a synthetic WAV file locally: PASS; no page exceptions. Device/browser compatibility not qualified.
