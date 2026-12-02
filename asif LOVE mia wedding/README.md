# Asif & Mia — Wedding Invitation

A responsive wedding invitation website based on the supplied reference screenshot.

## Run locally
1. Extract this folder.
2. Open it in VS Code.
3. Add your three couple photos to `images/` using the exact filenames below.
4. Add your MP3 songs to `music/`.
5. Open `index.html` with VS Code Live Server (recommended), or open it directly in a browser.

## Replace these photos
- `images/hero-couple.jpg` — PHOTO 01: wide hero/cover image (recommended landscape, 16:9).
- `images/story-couple.jpg` — PHOTO 02: story section image (recommended portrait or 4:5).
- `images/rsvp-couple.jpg` — PHOTO 03: RSVP section image (recommended landscape, 4:3).

If a photo is missing, a labelled placeholder appears instead.

## Add music
Put your own MP3 files in `music/`:
- `song-01.mp3`
- `song-02.mp3`
- `song-03.mp3`

Edit the `playlist` array near the top of `script.js` to change song titles, filenames, or the number of tracks. Music starts after the visitor clicks **Enter Invitation** because browsers generally block sound autoplay before a user gesture.

## RSVP
The RSVP form is intentionally demo-only. It displays a confirmation in the browser but does not send, store, or collect guest responses.

## Personalize
Search in `index.html` for the wedding date, venue, names, and event schedule to edit the visible invitation details.
