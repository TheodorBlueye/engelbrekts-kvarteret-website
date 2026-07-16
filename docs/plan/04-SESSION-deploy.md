# Session 4 — Deploy both sites to GitHub Pages

Goal: get **engelbrekts-kvarteret-website** AND **../dannes-website** live on free GitHub Pages URLs (`https://theodorblueye.github.io/<repo>/`), auto-deploying on every push to the default branch. Custom domains come later; document the switch but don't do it.

Both repos: default branch is **`master`** (not main). Work per-repo: branch `feat/deploy-github-pages`, PR, but for this session you MAY merge your own PR once the deploy workflow is green (deployment can't be verified without merging — tell the user you did).

## Per repo (do engelbrekts first, then repeat for dannes-website)

### 1. Vite base path
Create `vite.config.js`:
```js
import { defineConfig } from 'vite'
export default defineConfig({ base: './' })
```
Relative base works both on the github.io subpath and on a future custom domain — no env juggling. Verify after building that `dist/index.html` references assets as `./assets/...` and the Google Fonts + Maps embeds still load.

### 2. GitHub Actions workflow
`.github/workflows/deploy.yml` — standard official Pages flow:
- trigger: `push` to `master` + `workflow_dispatch`
- job 1 (build): checkout → setup-node 20 with npm cache → `npm ci` → `npm run build` → `actions/upload-pages-artifact` with `path: dist`
- job 2 (deploy): `actions/deploy-pages`, environment `github-pages`, needs build
- permissions: `pages: write`, `id-token: read`, `contents: read`

### 3. Enable Pages via API
`gh api -X POST repos/TheodorBlueye/<repo>/pages -f build_type=workflow` (if 409/already exists, `PUT` to update `build_type`). Verify with `gh api repos/TheodorBlueye/<repo>/pages`.

### 4. Verify end-to-end
- Push branch, open PR, merge, watch run: `gh run watch` (or poll `gh run list`)
- Fetch the live URL and check it returns 200 and contains the restaurant name
- Click-test critical paths on the live site: CSS loaded (not unstyled HTML), fonts, maps iframe, nav anchors
- If assets 404: the base path is wrong — fix before proceeding to the second repo

### 5. Docs
Append a "Deploy" section to each repo's `README.md`: live URL, "pushes to master auto-deploy", and the custom-domain switch (Settings → Pages → custom domain + DNS CNAME to `theodorblueye.github.io`; `base: './'` needs no change).

## Acceptance
- [ ] Both live URLs render the full styled sites
- [ ] Both repos: green Actions run on master
- [ ] READMEs updated with live URL + custom domain instructions
- [ ] Report both URLs to the user at the end

Write `docs/plan/HANDOFF-SESSION-4.md` in the engelbrekts repo (covering both repos) and commit it.
