# v0.1.0 validation
- PASS: Node syntax checks for application, seed, engine and service worker.
- PASS: engine tests across all 5 recipes, min/base/max quantities, wine and fat alternatives, fixed quantities, photo JSON round-trip and input validation.
- PASS: all 5 originals byte-for-byte identical to the downloaded source copies.
- PASS: manifest icons and all service worker precache paths exist.
- BLOCKED: automated browser smoke test. The installed Chromium wrapper points to a missing /usr/lib/chromium/chromium executable; no Playwright browser binary is installed. Browser UI, IndexedDB, service worker activation/offline reload, photo picker and PWA installation therefore remain unverified. The smoke test is included for running on a machine with a functioning browser.
- Not tested on physical iOS or Android.
- Ingredient data migrated from original HTML. Shared formatting sometimes displays decimals instead of original fractions; special-case rounding may differ slightly from original. The original pages remain available for comparison.
