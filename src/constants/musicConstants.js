export const SHARP_NOTES = [
  "C",
  "C#",
  "D",
  "D#",
  "E",
  "F",
  "F#",
  "G",
  "G#",
  "A",
  "A#",
  "B",
];

export const FLAT_NOTES = [
  "C",
  "Db",
  "D",
  "Eb",
  "E",
  "F",
  "Gb",
  "G",
  "Ab",
  "A",
  "Bb",
  "B",
];

export const ALL_KEYS = [
  "C",
  "Db",
  "D",
  "Eb",
  "E",
  "F",
  "F#",
  "Gb",
  "G",
  "Ab",
  "A",
  "Bb",
  "B",
];

export const FLAT_KEYS = new Set(["F", "Bb", "Eb", "Ab", "Db", "Gb"]);

export const NOTE_TO_SEMITONE = {
  C: 0,
  "B#": 0,
  "C#": 1,
  Db: 1,
  D: 2,
  "D#": 3,
  Eb: 3,
  E: 4,
  Fb: 4,
  F: 5,
  "E#": 5,
  "F#": 6,
  Gb: 6,
  G: 7,
  "G#": 8,
  Ab: 8,
  A: 9,
  "A#": 10,
  Bb: 10,
  B: 11,
  Cb: 11,
};

export const INTERVAL_TO_DEGREE_SHARP = [
  "1",
  "#1",
  "2",
  "#2",
  "3",
  "4",
  "#4",
  "5",
  "#5",
  "6",
  "#6",
  "7",
];

export const INTERVAL_TO_DEGREE_FLAT = [
  "1",
  "b2",
  "2",
  "b3",
  "3",
  "4",
  "b5",
  "5",
  "b6",
  "6",
  "b7",
  "7",
];

export const DIATONIC_MAJOR_OFFSETS = [0, 2, 4, 5, 7, 9, 11];
export const DIATONIC_MAJOR_QUALITIES = ["", "m", "m", "", "", "m", "dim"];
export const DIATONIC_QUALITY_LABELS = [
  "Major (Tonic)",
  "Minor (Supertonic)",
  "Minor (Mediant)",
  "Major (Subdominant)",
  "Major (Dominant)",
  "Minor (Submediant)",
  "Diminished (Leading Tone)",
];

export const CHORD_REGEX =
  /^([A-G][#b]?)(maj|min|m|dim|aug|sus|add|M|\+|-|°|ø)?(2|4|5|6|7|9|11|13|maj7|maj9|m7|dim7|sus2|sus4|add9|add2|6\/9)?([#b+-](?:5|9|11|13)|\(.*?\)|sus2|sus4|add9|add2|add4|no3|no5)*?(?:\/([A-G][#b]?))?$/;

export const SAMPLE_CHART = `Verse 1:
C      G/B     Am      F   Dm  G
Hide me now, under Your wings
C      G/B    Am       Dm      G
Cover me, within Your mighty hand

Chorus:
F         G         C
When the oceans rise and thunders roar
F         G         Am
I will soar with You above the storm
F          G          C
Father, You are King over the flood
F         G          C
I will be still and know You are God

Verse 2:
C        G/B    Am      F   Dm  G
Find rest my soul, in Christ alone
C        G/B     Am      Dm     G
Know His power, in quietness and trust

Chorus:
F         G         C
When the oceans rise and thunders roar
F         G         Am
I will soar with You above the storm
F          G          C
Father, You are King over the flood
F         G          C
I will be still and know You are God`;

export const DEFAULT_SETTINGS = {
  minorStyle: "m", // "m" | "dash"
  dimStyle: "dim", // "dim" | "degree"
  accidentalStyle: "auto", // "auto" | "flat" | "sharp"
  showExtensions: true,
  showSlashBass: true,
};
