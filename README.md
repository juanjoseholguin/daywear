# Daywear

A daily photo app where the theme comes from the real calendar of themed days. The date on the page wears the costume, and your group answers with one photo or video.

[Open the app](https://daywear-app.vercel.app) or read the [case study on Behance](https://www.behance.net/gallery/260633065)

![Daywear cover: the number 8 dressed as an octopus](caso/salida/portada.jpg)

## What it does

- **Today:** pull the corner to tear the page and see tomorrow. The next number gets dressed at 8 p.m.
- **Crew:** friends' photos stay covered until you post yours. One vote per day.
- **Wall:** photos from other people, if you choose to share yours there.
- **Days:** past days keep their costume, two jokers a week protect the streak, and the month becomes an image you can save.
- **Reel:** at 9 p.m. the day plays back with music written in code.
- Camera with photo and 6-second video, day and night colours, phone and desktop layouts, reduced motion.

English by default, Spanish if the browser is in Spanish. The switch in the header remembers your choice.

## Sample data

This is a working prototype without a server. People, votes and streaks are made up, and what you post stays in your browser. The sample photos are 3D scenes made for this project with three.js. The themed days are real; sources are in [DISENO.md](DISENO.md) (in Spanish).

Daywear is an independent concept, not affiliated with BeReal or Star Wars.

## Run it

```
npm install
npm run dev
npm run build
```

React, Vite, IndexedDB, MediaRecorder and Web Audio. Texts are in `src/textos`. Typeface: Truculenta (SIL Open Font License).

Design and code by Juan José Holguín. Built with AI-assisted development.
