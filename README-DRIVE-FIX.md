# Drive phone-player fix — 12 September 2026

Videos stay on Google Drive and play inside the portfolio. No video uploads, extra storage, API keys, or hosting accounts are needed for this version.

## Update your existing GitHub Pages website

Upload these four files from this folder (or extract them from the update ZIP):

- index.html — replace the existing file
- app.js — replace the existing file
- drive-player.js — add or replace
- drive-player.css — add or replace

Keep your existing style.css, thumbnails, and other images. Wait for GitHub Pages to finish deploying, then reload the page. The HTML uses new version numbers to refresh cached scripts and styles. Drive sharing permissions must continue to allow visitors to view the videos.

This is a separate complete website copy. The original portfolio and live site were not modified. The folder contains no video files.

## What was fixed

The live portrait player combined height:0, percentage padding and a maximum height. The percentage padding could exceed the height limit and squeeze the player to 320px wide. The new layout removes those conflicting rules and calculates the frame height from the available viewport, actual toolbar height, and surrounding padding.

The complete iframe remains visible on small phones and in landscape. Resizing responds to viewport changes without reloading the video. Larger view stays inside the site and preserves playback. Switching projects returns the panel to the top; closing it removes the iframe and stops playback. The website's Open in Drive link is removed.

Google still controls the buttons inside its iframe. This update fixes the surrounding clipping and sizing; it does not hide or replace Google's own controls or pop-out button.

## Browser verification

Actual Drive playback was verified for a portrait Mohammed Shami project and the landscape Strang Lila trailer. Playback continued across resizing and switching to/back from Larger view.

| Viewport | Content | Frame size | Bottom of site toolbar | Clipped |
| --- | --- | --- | --- | --- |
| 399 × 844 | Portrait | 384 × 683 | 808 | No |
| 320 × 568 | Portrait | 305 × 407 | 532 | No |
| 390 × 664 | Portrait | 375 × 503 | 628 | No |
| 844 × 390 | Portrait, rotated | 829 × 229 | 354 | No |
| 844 × 390 | Larger view | 844 × 329 | 390 | No |
| 390 × 664 | Landscape film | 375 × 274 | 399 | No |
| 1366 × 768 | Desktop landscape film | 629 × 417 | 593 | No |

Also checked: previous iframe removed on close, one iframe after project switching, panel reset to scrollTop 0, no captured browser script errors, JavaScript syntax, and unchanged project data.

These are real browser checks at phone-sized viewports, not tests on physical iPhone/Android hardware. Please also check your phone after deployment.

For a local preview, run Start-Preview.bat and open the address it prints.
