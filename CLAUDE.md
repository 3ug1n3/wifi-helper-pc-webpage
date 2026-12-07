# U不停歇 WiFi Helper — Download Website

The owner is non-technical: short, simple messages; Claude does the work.

## What's here
- `index.html` — the download page (title "U不停歇 / WiFi Helper", Windows + Android download buttons, Instagram link).
- `c.html` — shared-confession page ("Open in app / Get the app" button).
- `logo.png` — site logo.

## How it goes live
- GitHub repo: `3ug1n3/wifi-helper-pc-webpage`, branch `main`. GitHub Pages serves it at https://3ug1n3.github.io/wifi-helper-pc-webpage/
- Pushing to `main` publishes the site (about 1 minute). Check the live page after pushing.
- The Windows download button uses `releases/latest/download/UTAR-WiFi-Helper-Setup.exe`. New installers are released from the desktop app project, on this repo's Releases.

## Related
- Windows app: `D:\utar-wifi-desktop` (separate project — don't change it from here).

## Every session
- AUTOMATIC: run `git pull` first (commit any local changes first). Tell the owner in one line what came in.
- When a job is finished: commit and push.
