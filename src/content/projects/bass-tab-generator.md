---
title: Bass Tab Generator
year: 2026
order: 3
featured: true
summary: Turns an MP3 file into bass tabs automatically.
links:
  - { label: github, href: https://github.com/biu6iu/bass-tab-generator }
---

1. In my free time, I like to play the bass guitar, but as an rnb and soul fan, its bass lines are a bit more complex than the typical rock bass lines (no disrespect). So as someone with a very untrained ear, I struggle to play them by ear. This led me to put on my machine learning hat and come up with this. 
2. This project follows a five-stage pipeline: audio ingestion, source separation (Meta's Demucs), note transcription, key, tempo and metre analysis (Spotify's Basic Pitch, Librosa), then tab rendering (Krumhansl-Schmuckler algorithm).
3. It's honestly very bad at the moment and there is still a lot to work on, but I'm quite proud of it so far. 
