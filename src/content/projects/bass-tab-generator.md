---
title: Bass Tab Generator
year: 2026
order: 3
featured: true
summary: Turns an MP3 file into bass tabs automatically.
links:
  - { label: github, href: https://github.com/biu6iu/bass-tab-generator }
---

1. A five-stage pipeline: audio ingestion, source separation, note transcription, key, tempo and metre analysis, then tab rendering.
2. Pretrained models (Meta's Demucs for source separation, Spotify's Basic Pitch for pitch and onset detection) work alongside classical music information retrieval in librosa: constant-Q chroma features, Krumhansl-Schmuckler key finding and beat tracking.
