# EasyRead

A reading aid for students with dyslexia, low vision or attention difficulties, and for second-language readers. Built for the HACK4SERVICE Hackathon.

Features: personal setup test, reading profiles, sentence spotlight, read aloud, camera page scanner (OCR in the browser).

## Run
Open `index.html` through any web server (service workers need http/https), for example `python3 -m http.server`.

## Host free on GitHub Pages
Push these files to a repo, then Settings > Pages > Deploy from branch > main / root.

## Tools used
Browser Web Speech API (read aloud), Tesseract.js 5.1.1 (OCR), Free Dictionary API (dictionaryapi.dev) for English meanings, MyMemory API for translation, vanilla HTML/CSS/JS, service worker for offline use.
