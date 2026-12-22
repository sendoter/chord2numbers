# Chord2Number Converter
## Chord Chart to Nashville Number System (NNS) Converter

A modern ReactJS and Tailwind CSS web application that converts traditional chord charts into the **Nashville Number System (NNS)**. Built as a practical tool for practice, band rehearsals, and worship services, it helps musicians transition from reading traditional chord letters to understanding and playing with scale-degree numbers.

## Features

- **Music Theory Conversion Engine**: Converts chords using key-relative semitone offset math rather than hardcoded lookups. Supports all 12 musical keys, major/minor, diminished/augmented, suspended (`sus2`, `sus4`), extended (`7`, `maj7`, `9`, `11`, `13`), altered chords, slash chords/inversions, and sharp/flat enharmonic spelling.
- **Key Detection & Transposition**: Automatically suggests likely keys based on the chords in your chart, allows manual key selection, and transposes traditional chords to any target key while keeping Nashville Numbers consistent.
- **Three Viewing Modes**: Switch seamlessly between **Traditional Chords**, **Nashville Numbers**, and **Side-by-Side** comparison views with aligned monospace chord-over-lyric formatting.
- **Interactive Learning & Practice Mode**:
  - Hover or click any chord or Nashville Number to view its harmonic relationship and explanation in the **Explanation Bar**.
  - Color-coded **Diatonic Chord Reference** panel (Major, Minor, Diminished) for the selected key.
  - **Practice Mode** hides chord names behind numbers so you can click to peek during rehearsal.
  - Built-in **NNS Guide** modal covering standard major-key patterns, slash chords, extensions, and borrowed chords.
- **Configurable NNS Notation Settings**: Choose between `6m` vs. `6-`, `7dim` vs. `7°`, auto/flat/sharp chromatic accidentals, and toggle extensions or slash bass degrees.
- **Chart Editor & Metadata Fields**: Dedicated manual chord/lyrics editor supporting `Title:`, `Artist:`, and `Key:` metadata headers, plus a URL Import tab designed with an adapter hook for serverless proxies.
- **Local Song Library, Copy & Print**: Save, search, load, and delete charts locally in `localStorage`, copy formatted plain-text NNS or traditional charts to the clipboard, and print clean, ink-friendly sheets.
- **Light & Dark Mode**: Class-based Tailwind v4 dark mode persisted in `localStorage` with a toggle in the header.

## Tech Stack

- **ReactJS** (Vite)
- **Tailwind CSS v4** (`@tailwindcss/vite`) with `@custom-variant dark`
- **Typography**: Plus Jakarta Sans (UI) & JetBrains Mono (chords/NNS alignment)
- **Storage**: Browser `localStorage` (no backend required for core functionality)

## Project Structure

```text
src/
├── constants/
│   └── musicConstants.js     # Notes, intervals, regex, defaults, sample chart
├── utils/
│   ├── musicTheory.js        # Chord parser, transposer, NNS converter, diatonic scale
│   └── chartParser.js        # Line detection, key detection, plain-text export
├── components/
│   ├── layout/
│   │   └── Header.jsx        # Sticky header, dark mode toggle, modal triggers
│   ├── controls/
│   │   └── ControlBar.jsx    # Key selectors, view switcher, Practice Mode, actions
│   ├── editor/
│   │   └── EditorPanel.jsx   # Manual chart editor & URL import adapter tab
│   ├── learning/
│   │   ├── ExplanationBar.jsx    # Interactive chord-to-NNS explanation banner
│   │   └── DiatonicRefPanel.jsx  # Color-coded 7-chord diatonic reference row
│   ├── chart/
│   │   ├── ChordLine.jsx     # Interactive monospace chord/NNS token renderer
│   │   └── ChartWorkspace.jsx # Chords, NNS, and Side-by-Side chart container
│   └── modals/
│       ├── SettingsModal.jsx # NNS notation preferences
│       ├── LibraryModal.jsx  # Searchable localStorage song library
│       └── GuideModal.jsx    # Quick-reference Nashville Number System guide
├── index.css                 # Tailwind v4 import, dark variant, fonts, animations
└── App.jsx                   # State orchestration, library sync, theme persistence
```

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

<!-- ## Limitations & Optional Extensions

- **URL Importing (CORS)**: Direct browser requests to sites like Ultimate Guitar or Worship Together are blocked by browser CORS policies and dynamic JS rendering. The Manual Input tab is fully functional out of the box. To enable live URL importing, connect the `EditorPanel.jsx` URL handler to a lightweight serverless proxy (such as a Cloudflare Worker or Vercel Function) with site-specific parsing adapters.
- **Community Song Library**: The built-in library saves songs to your browser's `localStorage`. To share songs across users, swap the save/load handlers in `App.jsx` with a BaaS platform like Supabase or Firebase. -->

## License

MIT