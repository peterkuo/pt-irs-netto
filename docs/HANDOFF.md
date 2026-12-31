# HANDOFF — pt-irs-netto

- **Status**: `PUBLISHED` (T1-URGENT #44 upgraded to 2026 OE & `calculator-kit v1.2`, pushed to `origin/main`)
- **Updated**: `2026-12-31`
- **Shell**: `calculator-kit v1.1.0` / locked `v1.1.0-shell` (`SHELL_VERIFIED: true`)
- **Law Spec**: `docs/LAW-SPEC.md` — `R0-VERIFIED` (`check-law-spec.mjs --require-r0-verified` PASS)
- **Test Profile**: `tools/test-profile.json` (`R219 confirmed v002`)
- **Hard Gates**: All 8/8 gates verified via `run-all-gates.mjs pt-irs-netto`
- **Independent Jury 2.2 Audit**: PASS — 97/100 (Round 1, 0 P0 / 0 P1)

## Notes for GH Publisher
- Run standard single-line repo creation, push to `main`, enable GitHub Pages, and enqueue `directory-queue` using `tools/directory-names.json`.
