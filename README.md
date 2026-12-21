# TempDesk interface captures

A focused public gallery of 15 inspected TempDesk interface images. Each image is copied byte for byte from its source evidence file. `gallery.json` records the source revision, source path, capture time, viewport and image SHA-256.

## Included evidence

The gallery includes the 13 active records from the source repository's reviewed `receipt.json` files and both active records in `docs/evidence/offline-school-e13efa0/inventory.json`. Each image hash matches its receipt, and each source revision is an ancestor of the source repository's `main` at `7d82416fcc391f09bd5e71e5a6626c02a1f916a6`.

The two `portal-host-reopen-ff5b6b4` images are excluded because their pixels contain the task-specific Compose project identifier. Other image files under the source evidence directory are excluded because there is no matching inspected receipt. Non-image evidence, including JSON and PDF files, is not part of this image gallery.

## Local preview

Open `index.html` from a static HTTP server. The inventory search and task filters load from `gallery.json`.

## Deployment

GitHub Pages is deployed from `.github/workflows/pages.yml`. The source project is [TempDesk](https://github.com/Ding-Ding-Projects/tempdesk-). Add this gallery's deployed home URL to the source project's `README.md` with a clear label identifying it as the TempDesk screenshot gallery.

## Dim Sum condition

The dim sum code (the dim sum surprise, its switch and the dim sum release code
names) can never be turned off and may not be modified, removed or bypassed
without written permission. See `LICENSE`.

## Feature conditions

Each feature the software ships is protected by its own condition in `LICENSE`. No one may modify,
remove, disable or bypass a protected feature without written permission.
