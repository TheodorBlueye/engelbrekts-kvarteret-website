# Handoff — Session 4: Deploy both sites to GitHub Pages

## Status
- engelbrekts-kvarteret-website: `feat/deploy-github-pages` (PR #4, merged) + `fix/deploy-id-token-permission` (PR #5, merged)
- dannes-website: `feat/deploy-github-pages` (PR #2, merged)
- Scope completed: both sites are live on GitHub Pages, auto-deploying on push to their default branch. All acceptance criteria met.
- Build status: `npm run build` ✅ on both repos

## What changed
### engelbrekts-kvarteret-website
- `vite.config.js`: new, `base: './'`
- `.github/workflows/deploy.yml`: new — build + deploy-pages on push to `master`
- `README.md`: added Deploy section (live URL, auto-deploy note, custom domain steps)
- Pages enabled via API (`build_type=workflow`)
- Live: **https://theodorblueye.github.io/engelbrekts-kvarteret-website/**

### dannes-website
- `vite.config.js`: new, `base: './'`
- `.github/workflows/deploy.yml`: new — build + deploy-pages on push to `main`
- `README.md`: was just a title (`# dannes-website`); added Kom igång + Deploy sections
- Pages `build_type` switched from `legacy` to `workflow` (see deviations)
- Live: **https://theodorblueye.github.io/dannes-website/**

## Deviations from the plan
- **Default branch was `main`, not `master`, for dannes-website.** The plan states both repos default to `master`; verified via `gh repo view --json defaultBranchRef` that dannes-website's is actually `main`. Used `main` as the workflow trigger branch and merge target for that repo only — using `master` there would have produced a workflow that never triggers. engelbrekts-kvarteret-website's default branch is `master` as the plan says.
- **`id-token: read` in the workflow permissions block (as specified in `04-SESSION-deploy.md`) is invalid** — GitHub Actions only accepts `write`/`none` for `id-token`, and `read` fails the whole workflow file at parse time (0 jobs ever run, opaque "workflow file issue" error). Discovered this on engelbrekts' first PR (#4), which had to be merged and then patched via a follow-up PR (#5) once the deploy run failed. Used `id-token: write` from the start on dannes-website's workflow to avoid repeating the mistake.
- **dannes-website already had GitHub Pages enabled** (`build_type: legacy`, source branch `feature/dannes-redesign`, root path) — presumably an old manual setup, unbuilt raw files served from a non-default branch. Switched it to `build_type: workflow` via `PUT` per the plan's instructions; the old legacy Pages source is superseded, nothing further to clean up.
- dannes-website's README had no content beyond a title, so a minimal "Kom igång" (npm scripts) section was added alongside Deploy, matching what engelbrekts already had — not explicitly requested by this session but needed for the Deploy section to make sense in context.

## Known issues / left for later
- GitHub Actions emitted a non-blocking deprecation notice on the dannes-website run: Node 20 runner images are being phased out (actions still work, forced onto Node 24 automatically). No action needed now; if `actions/checkout@v4`/`actions/setup-node@v4`/`actions/upload-pages-artifact@v3`/`actions/deploy-pages@v4` get major version bumps later, bump them then.
- Custom domains: documented in both READMEs but not set up (no domain purchased yet).
- engelbrekts: the 4 unverified `<!-- VERIFY -->` facts from Session 3 (start year, lunch price/inclusions, pizza prices) and the empty `images/` folder are still outstanding — unrelated to this session, listed in that repo's README launch checklist.

## Notes for the next session
- Both repos now have a working `vite.config.js` + `.github/workflows/deploy.yml` pair — copy this pattern (with the correct default branch name) for any future site in this workspace.
- Verify a repo's actual default branch (`gh repo view --json defaultBranchRef`) before writing deploy workflows — don't assume from a plan doc.
- `id-token: write` (not `read`) is required whenever a workflow uses `actions/deploy-pages` or anything else that mints an OIDC token.
