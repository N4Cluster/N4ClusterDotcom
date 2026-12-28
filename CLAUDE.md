# N4ClusterDotcom

## Branching
Never commit directly to `master` or any `release/*` branch. Always create a feature branch first (`feat/*`, `fix/*`, `chore/*`, `docs/*`) and open a PR.

Current integration target: `release/2026.18` (same release line as n4-storefront-bff). PR feature branches into it, not `master`.

- **Release notes:** they live in the separate `N4Cluster/n4-release-notes` repo and are written only once changes are
  certified on dev. A PR here never edits a notes file. Its description has a `## Release note` section: one plain
  sentence for the person affected (or "None: <why>"), then `Deploy steps:` with migrations, service order, secrets and
  Terraform (or "none"). Write the deploy steps with the PR, because dev needs them too. This repo is public:
  keep internal details out of the description. When the owner says a change is good on dev, label its PR `dev-certified`; never on your own judgement. The rest is in that repo's README.

## After merging a feature branch
Run `/graphify --update` (or `graphify update` if outside Claude Code) on the integration branch so `graphify-out/graph.json` reflects the merged changes.

## Design Context
`PRODUCT.md` (register, users, positioning, brand personality, anti-references) and `DESIGN.md` (color/typography/component tokens, North Star "The Neighborhood Ledger") capture this site's strategic and visual identity for the `impeccable` design skill. Read both before any UI/copy work that touches visual design; `.impeccable/design.json` is the machine-readable sidecar DESIGN.md's live-mode tooling reads.

## Actions budget

The N4Cluster org is on the GitHub Free plan: 2,000 Actions minutes a month (Dec 2026 used about 8,600). Check locally before pushing or dispatching a build/deploy when the Mac can run it (not every build fits); batch every service a change touches into one dispatch; never re-dispatch just to see if it passes.
