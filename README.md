# ROBOLENGUA — Vielha 2027

Static website for the ROBOLENGUA language, computational-thinking and robotics challenge. The language activities focus on **English and French**.

## Published activity flow

1. **Landing page — `index.html`**: event introduction and entry point.
2. **Mission 1 — `mission1.html`**: students convert decimal values 14 and 17 into five-bit binary codes. After both are correct, the teacher provides the team's access code.
3. **Mission 2 — `mission2.html`**: the team converts five binary codes into decimal numbers, uses the A=1 to Z=26 alphabet key and discovers its team name. The teacher validates the result and provides the Mission 3 access card.
4. **Mission 3 — `mission3.html`**: the team enters its access code, discovers a seven-letter word, converts each letter into a five-bit binary code and validates the seven codes individually. After three incorrect five-bit attempts on a letter, a HINT button appears. The numerical values of the word's letters are visible only while the button is held down, encouraging students to take written notes. Once all seven codes are correct, the team submits the complete 35-bit message and restores the robot's communication system.
5. **Scratch challenge**: next activity, not yet designed or implemented. After Mission 3, students return to the teacher for validation and further instructions.

## Team access data

| Team | Mission 2 access | Mission 3 access | Mission 3 word |
|---|---|---|---|
| PIXEL | `HELLO27` | `GEAR27` | SENSORS |
| ROBOT | `BONJOUR27` | `BYTE27` | CIRCUIT |
| DEBUG | `CIRCUIT27` | `MAKER3` | PROGRAM |
| CODES | `ROBOTICS27` | `ROBOT3` | ROBOTIC |
| LOGIC | `CREATE27` | `THINK3` | MACHINE |
| INPUT | `PARLE27` | `PIXEL3` | LOGICAL |

These codes are classroom routing codes, not secure authentication credentials. The site is static and the client-side source can be inspected.

## Project structure

```
robolengua/
├── index.html
├── mission1.html
├── mission2.html
├── mission3.html
├── README.md
├── assets/
│   ├── favicon.svg
│   └── robolengua-poster.webp
├── css/
│   └── style.css
├── js/
│   └── app.js
└── stations/
    ├── station-1.html   # legacy URL redirects to mission1.html
    └── station-2.html   # legacy URL redirects to mission2.html
```

The landing-page identity is built with HTML, CSS and inline SVG. The poster asset is retained in `assets/` as a project resource; it is not used as a replacement for the native landing-page design.

## Publish with GitHub Pages

1. Open repository **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch **main** and folder **/(root)**.
4. Save. GitHub Pages publishes the site at the URL shown in the Pages settings.
