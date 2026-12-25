# RAMATECHCODE — Abiodun Ijalo Oosha Birthday Tribute

## IMPORTANT: where to add pictures, videos and music

Open `script.js`. At the VERY TOP are three editable lists:

1. `PHOTO_SLIDES` — add each photo filename here.
2. `VIDEO_SLIDES` — add each video filename here.
3. `MUSIC_FILE` — set the MP3 filename here.

### Photo setup
Copy photos into `assets/photos/`. Example:
- `assets/photos/photo1.jpg`
- `assets/photos/photo2.jpg`

Then in `script.js`:
```js
const PHOTO_SLIDES = [
  { src: "assets/boss.webp", caption: "THE CELEBRANT" },
  { src: "assets/photos/photo1.jpg", caption: "ON SET" },
  { src: "assets/photos/photo2.jpg", caption: "RED CARPET" }
];
```
The filename and extension must match exactly. `Photo1.JPG` and `photo1.jpg` are different on many web hosts.

### Video setup
Copy videos into `assets/videos/`. MP4 (H.264 video + AAC audio) is recommended.
```js
const VIDEO_SLIDES = [
  { src: "assets/videos/scene1.mp4", title: "MOVIE SCENE" },
  { src: "assets/videos/bts.mp4", title: "BEHIND THE SCENES" }
];
```
Avoid huge files; compress clips before publishing. Test each clip locally.

### Music setup
Copy an MP3 you own or have permission to use into `assets/music/`, then:
```js
const MUSIC_FILE = "assets/music/birthday-instrumental.mp3";
```
A visitor must tap SOUND ON because browsers block autoplay with sound.

## Do not use Windows copy paths
Wrong: `C:\Users\YourName\Pictures\photo1.jpg`
Correct: `assets/photos/photo1.jpg`

## Run on Windows
1. Extract the ZIP.
2. Open the project folder in VS Code.
3. Right-click `index.html` and choose Open with Live Server (install the Live Server extension if needed), or open `index.html` in a browser.
4. Keep all folders together.

## Publish
Upload the entire project folder to Netlify or connect its GitHub repository. Do not upload only `index.html`; include `style.css`, `script.js` and the complete `assets` folder.

## Notes
- The guestbook stores messages only in the current visitor's browser. A public shared guestbook needs a database.
- The countdown is inactive until `BIRTHDAY_DATE` is filled with a real YYYY-MM-DD date.
- The timeline is generic and should be updated only with verified career facts.
- Confirm permission before publishing private photos, film clips, interviews or copyrighted music.
"# ijalooosha" 
