# Glasswright Archive Terminal

A small, single-purpose in-universe retrieval terminal for GitHub Pages. A visitor enters a phrase, the matching audio begins, the associated message types onto the screen, and the terminal returns to the access screen when the audio ends.

## Add a record

1. Put the audio file in `assets/audio/` (MP3, WAV, or another browser-supported format).
2. Open `codes.js` and add an entry to `window.RETRIEVAL_RECORDS`:

```js
"YOUR-PHRASE": {
  id: "REC-003",
  audio: "assets/audio/record-003.mp3",
  message: "The message shown to the visitor.\n\nNew paragraphs can be separated with two newlines."
}
```

3. Use a unique phrase for every record. Phrases are case-insensitive; spaces at the beginning or end are ignored.
4. Commit the audio file and the updated `codes.js` together.

The example records in `codes.js` are placeholders. Replace them or remove them before publishing.

## Publish with GitHub Pages

1. Create a new GitHub repository and upload the contents of this folder (the files should be at the repository root, not inside another nested folder).
2. Open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then save.
4. Wait for GitHub Pages to publish the site.

No build step, server, framework, or API key is required.

## Notes

- This is a front-end experience. Anyone who can inspect the deployed site's source can discover the phrases and message text. It is atmospheric access control, not secure authentication.
- Audio playback begins from the visitor's Enter-button interaction to satisfy browser autoplay restrictions.
- If an audio file is missing or cannot play, the message still appears and the terminal returns to the entry screen after the text finishes.
- To return to a separate existing main-menu page instead of this terminal's access screen, change `returnToEntry()` in `app.js` to navigate to that page (for example, `window.location.href = '../index.html'`). The current default is a self-contained access menu, so it works as a standalone GitHub Pages repository.
