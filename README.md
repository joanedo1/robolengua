# ROBOLENGUA — Vielha 2027

A static website for the ROBOLENGUA language, computational-thinking and robotics event. The student-facing website and activities are in English. Language activities focus on English and French.

## Student journey

1. **Landing page — `index.html`**: introduces ROBOLENGUA and links to the event briefing and first mission.
2. **Event briefing — `briefing.html`**: explains the story, three missions, Scratch challenges, suggested three-hour schedule, teacher checkpoints and team logbook.
3. **Mission 1 — `mission1.html`**: students convert decimal values 14 and 17 into five-bit binary codes. After both are correct, the teacher provides the team's access code.
4. **Mission 2 — `mission2.html`**: the team converts five binary codes into decimal numbers, uses the A=1 to Z=26 alphabet key and discovers its team name. The teacher validates the result and provides the Mission 3 access card.
5. **Mission 3 — `mission3.html`**: the team enters its access code, discovers a seven-letter word, converts each letter into a five-bit binary code and validates the seven codes individually. After three incorrect five-bit attempts on a letter, a HINT button appears. Holding it reveals the numerical values briefly, encouraging students to record them in the team logbook. Once all seven codes are correct, the team submits the complete 35-bit message and restores the robot's communication system.
6. **Scratch challenges**: three progressive projects. Students show each completed challenge to the teacher, who provides the next access code. After the final teacher validation, the team can generate its Programming Expert certificate.

## Team access data

| Team | Mission 2 access | Mission 3 access | Mission 3 word |
|---|---|---|---|
| PIXEL | `HELLO27` | `GEAR27` | SENSORS |
| ROBOT | `BONJOUR27` | `BYTE27` | CIRCUIT |
| DEBUG | `CIRCUIT27` | `MAKER3` | PROGRAM |
| CODES | `ROBOTICS27` | `ROBOT3` | ROBOTIC |
| LOGIC | `CREATE27` | `THINK3` | MACHINE |
| INPUT | `PARLE27` | `PIXEL3` | LOGICAL |

These codes are classroom routing codes, not secure authentication credentials. The site is static and its client-side source can be inspected.

## Project structure

```
robolengua/
├── index.html
├── briefing.html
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
    ├── station-1.html
    └── station-2.html
```

The landing-page identity is built with HTML, CSS and inline SVG. The poster asset is retained as a project resource; it is not used as a replacement for the native landing-page design.

## Publish with GitHub Pages

1. Open repository **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch **main** and folder **/(root)**.
4. Save. GitHub Pages publishes the site at the URL shown in the Pages settings.
