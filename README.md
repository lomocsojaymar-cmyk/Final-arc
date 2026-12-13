# Lost & Found landing page

A responsive landing page introducing the campus Lost & Found system. The design includes two phone mockups showing the login and user dashboard, a mobile preview switcher, an embedded YouTube demonstration, and Android download buttons opening the supplied Google Drive folder. Watch-demo links scroll to the responsive player; an optional YouTube link is available beneath it.

The phone interfaces are illustrative recreations based on the app source, with an example account. They are not live sign-in forms. The app is distributed through Google Drive; no app-store listing is implied.

## Preview

Open `index.html` in a browser, or serve this folder locally:

```sh
python -m http.server 8080
```

Then visit `http://localhost:8080`.

## Files

- `index.html`: page content, embedded YouTube player, and download links
- `styles.css`: desktop, tablet, and mobile styles
- `app.js`: accessible mobile navigation and phone-preview switching
- `icon.svg`: site icon
- `assets/`: app logo and Google sign-in mark from the mobile app
- `assets/lost-found-user-guide.pdf`: visually checked installation and usage guide
- `LANDING-PAGE-CHECKLIST.md`: requirement-by-requirement status and outstanding evidence

The page also includes requirements, version information, installation steps, troubleshooting, and footer resource links. The checklist deliberately leaves actual screenshots, final APK compatibility, team/institution/support details, live browser checks, and anonymous public access unverified until evidence is supplied.

No dependency installation or build step is required. The page can be hosted by any static website provider. Google Fonts requires an internet connection; system fonts are used as a fallback.

Local reference repositories and Sites deployment folders are excluded by `.gitignore`.
