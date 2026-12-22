# Pantry & Table — v0.1.0
A local-first family cookbook PWA. No account, telemetry, backend, or framework dependency. Australian English and metric quantities. Not yet published.

## Current state
- Five editable recipes migrated from the original HTML; original files are included byte-for-byte under `originals/`.
- Search by title or ingredients, category filters, favourites, quantity slider/manual input, ingredient checklist, recipe-specific options, notes, and step-by-step cooking mode.
- Recipe editor for title, category, description, source URL, base quantity, range, ingredients, fixed amounts, and steps. Existing special option rules remain in the JSON; the editor doesn't edit those rules directly.
- Take/select photos via the device image picker (camera availability varies by OS/browser). Cover, ingredient and step galleries; JPEG compression to at most 1500 pixels on longest side. Maximum 20 photos per section.
- IndexedDB stores recipes and photos on the current browser/origin. No cross-device sync. Clearing site data, private browsing, storage eviction, or switching origin can remove or separate data: export backups.
- Import/export standalone recipe JSON and full cookbook JSON including embedded photos. Imports with colliding IDs become new copies rather than overwriting.
- HTML import extracts visible text into an unsaved draft; it does not execute imported scripts or automatically understand arbitrary scaling logic. The original five HTML versions remain available via links.
- Install manifest, app icons and versioned service worker precache the app plus the five originals. Offline use is intended after successful first load and service worker activation. Video links need internet.

## Next safest action: local desktop test
Extract the archive. From the extracted `recipe-app-v0.1.0` directory, with Python 3 installed, run:

    python -m http.server 8080 --bind 127.0.0.1

Open http://localhost:8080/ in Chrome or Edge. Keep the terminal running. To stop, press Ctrl+C. On Windows, use the `py` launcher if Python is installed under that name. Do not open the HTML directly if testing installability or offline behaviour.

Try a recipe, adjust quantity, favourite it, attach a photo, add a personal recipe, and export a backup under Library tools. Close/reopen at the same URL. For the offline test, allow service worker registration, then switch DevTools Network to Offline and reload.

## Deployment (not performed)
Deploy this directory's web files to HTTPS static hosting that you control. The app's server contains seed recipes; personal recipes/photos remain on each device. Do not publish seed material publicly without reviewing attribution and distribution rights. Hosting access controls and synchronisation are not implemented. Install from Safari's Add to Home Screen on iOS or Chrome's Install app menu on Android. Original recipe links open in the browser; camera picker and installation should be checked on each real device.

For an app update: issue a new versioned cache name, deploy the full consistent asset set, and let the previous open app close before activation. IndexedDB is separate from the static asset cache. Back up first and preserve the hosting origin.

## Files
- index.html / style.css / app.js — application
- engine.js — recipe normalisation and scaling
- seed.js — five structured recipes
- originals/ — original standalone HTML (unmodified)
- manifest.webmanifest / sw.js / icons/ — PWA support
- recipe-example.json — portable example (can import directly)
- RECIPE-FORMAT.md — canonical recipe schema and authoring guidance
- tests/ — engine and browser smoke tests

## Tests
Engine tests run with Node.js, no packages needed: `node tests/engine.cjs`.
The browser smoke test uses Playwright and local Chromium (set CHROMIUM_PATH if needed), with the server running at APP_URL (default http://127.0.0.1:8765/). See TEST-RESULTS.md for the actual run status.

## Future work
Real iOS/Android device testing and HTTPS hosting, followed by cooking timers, shopping lists, history, optional cloud sync, ZIP recipe-with-photo interchange, and multi-recipe planning. These are not included in 0.1.0.
