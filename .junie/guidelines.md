### Project overview

This repository is a static website for product listings. It consists of HTML files with lightweight CSS/JS and static assets under `imgs/`. Hosting is configured via Firebase Hosting using the root directory as the public folder.

Relevant files:
- `index.html` plus several product pages like `matebook-e.html`, `matepad-2022.html`, etc.
- `carousel.css` and `carousel.js` for a simple image carousel.
- `firebase.json` with a minimal Hosting configuration.
- `package.json` exists but has no build tooling (no bundler; `scripts.test` is a placeholder).

### Build and configuration

There is no build step. The site is designed to be served as-is from the repository root.

Firebase Hosting:
- `firebase.json` contains:
  - `hosting.public: "./"` — the site is served from the repository root.
  - `hosting.ignore` excludes dotfiles and `node_modules` from deployment.
- No `projectId` is committed. To deploy, select/associate a Firebase project locally:
  1. Install Firebase CLI: `npm i -g firebase-tools` (or use `npx firebase-tools ...`).
  2. Authenticate: `firebase login`.
  3. Associate a project in this folder: `firebase use --add` and pick an existing project (or create one in the Firebase Console first).
  4. Preview locally with the emulator: `firebase emulators:start --only hosting`.
  5. Deploy: `firebase deploy --only hosting`.

Local static preview (without Firebase):
- Any static HTTP server from the repository root works. Examples:
  - Python: `python3 -m http.server 8080`
  - Node serve: `npx serve -l 8080 .`
  - Open `http://localhost:8080/` and follow links to subpages. Relative asset paths assume root serving.

### Testing

There is no runtime test framework required for this static site. For regressions and CI smoke checks, use shell-based validations that assert existence and minimal correctness of key files/assets.

How we verified an example test in this repository:
- A temporary smoke script was created and executed successfully to ensure the examples below work. It is not kept in the repo to avoid clutter, but you can recreate it as shown.

Example: create `tests/smoke.sh` and run it
1) Create the file `tests/smoke.sh` with the following content:

```
#!/usr/bin/env bash
set -euo pipefail

# Simple smoke checks for the static site.
# Run from the project root: bash tests/smoke.sh

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT_DIR"

echo "==> Static site smoke test starting"

# 1) Key files exist
required_files=(
  "index.html"
  "matebook-e.html"
  "matepad-2022.html"
  "teclado-logitech.html"
  "sony-audifonos.html"
  "mouse-hp.html"
  "adaptador-mac.html"
  "macally-base.html"
  "matebook-amd.html"
  "404.html"
  "carousel.css"
  "carousel.js"
  "firebase.json"
)

for f in "${required_files[@]}"; do
  [[ -f "$f" ]] || { echo "Missing required file: $f"; exit 1; }
done
echo "✔ Required files present"

# 2) HTML files have basic structure
for html in *.html; do
  grep -qi "<html" "$html" || { echo "<html> tag not found in $html"; exit 1; }
  grep -qi "<body" "$html" || { echo "<body> tag not found in $html"; exit 1; }
done
echo "✔ Basic HTML structure validated"

# 3) Critical images exist
images=(
  "imgs/matebook-e-1.jpg"
  "imgs/matebook-e-2.jpg"
  "imgs/matebook-e-3.jpg"
  "imgs/matebook-e-4.jpg"
  "imgs/matebook-e-5.jpg"
  "imgs/matebook-e-6.jpg"
  "imgs/matebook-e-7.jpg"
  "imgs/matebook-1.jpg"
  "imgs/hp.jpg"
  "imgs/logitech.jpg"
)
for img in "${images[@]}"; do
  [[ -f "$img" ]] || { echo "Missing image: $img"; exit 1; }
done
echo "✔ Key images present"

# 4) Firebase hosting config is sane
grep -q '"hosting"' firebase.json && grep -q '"public"' firebase.json || {
  echo "firebase.json is missing expected hosting/public entries"; exit 1;
}
echo "✔ Firebase hosting config present"

echo "==> Smoke test PASSED"
```

2) Make it executable and run it from the project root:
```
chmod +x tests/smoke.sh
bash tests/smoke.sh
```

3) Extending tests:
- Add checks for new pages/assets by appending to `required_files`/`images` arrays.
- Add content checks with `grep -q` for expected strings in each page.
- Integrate into CI by invoking the script in your pipeline before deployment.

Notes on test discipline:
- Since the site is fully static, avoid introducing heavyweight test frameworks unless you add a build system. Keep smoke tests fast and deterministic.
- If you later add Node tooling (e.g., linting or HTML validators), place config locally and keep deploy-time behavior unchanged.

### Development notes and code style

- HTML/CSS/JS is plain and directly embedded/linked; there is no module bundling. Keep relative asset paths stable under root serving.
- Use semantic HTML where practical; current pages are Spanish-language and contain descriptive content sections. Maintain consistent tone and language.
- `carousel.js` should not rely on build-time transforms; test it in a real browser over HTTP (not `file://`) to avoid CSP and module-loading quirks.
- Asset hygiene: keep all images under `imgs/` and reference them with relative paths starting at the root (e.g., `imgs/…`). Avoid leading slashes that assume domain root unless you always deploy at `/`.
- 404 handling: `404.html` exists; Firebase Hosting will serve it for unknown routes by default.
- If you add new pages, remember to link them from `index.html` (and anywhere else appropriate) and include them in the smoke test arrays.
