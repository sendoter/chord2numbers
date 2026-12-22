import {
  SHARP_NOTES,
  FLAT_NOTES,
  FLAT_KEYS,
  NOTE_TO_SEMITONE,
  INTERVAL_TO_DEGREE_SHARP,
  INTERVAL_TO_DEGREE_FLAT,
  DIATONIC_MAJOR_OFFSETS,
  DIATONIC_MAJOR_QUALITIES,
  DIATONIC_QUALITY_LABELS,
  CHORD_REGEX,
} from "../constants/musicConstants";

export function parseChord(token) {
  const clean = token.trim();
  if (!clean) return null;

  const match = clean.match(CHORD_REGEX);
  if (!match) return null;

  const [, root, qualityRaw = "", extRaw = "", altRaw = "", bass = null] =
    match;
  if (!(root in NOTE_TO_SEMITONE)) return null;
  if (bass && !(bass in NOTE_TO_SEMITONE)) return null;

  let quality = "";
  let extension = extRaw || "";
  let alterations = altRaw || "";

  if (qualityRaw === "m" || qualityRaw === "min" || qualityRaw === "-") {
    quality = "m";
  } else if (qualityRaw === "dim" || qualityRaw === "°") {
    quality = "dim";
  } else if (qualityRaw === "ø") {
    quality = "m";
    extension = "7b5";
  } else if (qualityRaw === "aug" || qualityRaw === "+") {
    quality = "aug";
  } else if (qualityRaw === "maj" || qualityRaw === "M") {
    quality = "";
    extension = "maj" + extension;
  } else if (qualityRaw === "sus") {
    quality = "";
    extension = "sus" + extension;
  } else if (qualityRaw === "add") {
    quality = "";
    extension = "add" + extension;
  }

  return {
    original: clean,
    root,
    quality,
    extension,
    alterations,
    bass,
  };
}

export function getNoteName(semitone, preferFlats) {
  const normalized = ((semitone % 12) + 12) % 12;
  return preferFlats ? FLAT_NOTES[normalized] : SHARP_NOTES[normalized];
}

export function transposeChord(parsed, semitoneShift, targetKey) {
  if (!parsed) return "";
  const preferFlats = FLAT_KEYS.has(targetKey);
  const newRoot = getNoteName(
    NOTE_TO_SEMITONE[parsed.root] + semitoneShift,
    preferFlats,
  );
  const newBass = parsed.bass
    ? getNoteName(NOTE_TO_SEMITONE[parsed.bass] + semitoneShift, preferFlats)
    : null;
  return `${newRoot}${parsed.quality}${parsed.extension}${parsed.alterations}${
    newBass ? "/" + newBass : ""
  }`;
}

export function chordToNashville(parsed, key, settings) {
  if (!parsed) {
    return { nns: "?", explanation: "Unrecognized chord", isDiatonic: false };
  }

  const keySemitone = NOTE_TO_SEMITONE[key] ?? 0;
  const rootSemitone = NOTE_TO_SEMITONE[parsed.root];
  const interval = (((rootSemitone - keySemitone) % 12) + 12) % 12;

  const useFlats =
    settings.accidentalStyle === "flat"
      ? true
      : settings.accidentalStyle === "sharp"
        ? false
        : FLAT_KEYS.has(key);

  const degree = useFlats
    ? INTERVAL_TO_DEGREE_FLAT[interval]
    : INTERVAL_TO_DEGREE_SHARP[interval];

  let qualStr = "";
  if (parsed.quality === "m") {
    qualStr = settings.minorStyle === "dash" ? "-" : "m";
  } else if (parsed.quality === "dim") {
    qualStr = settings.dimStyle === "degree" ? "°" : "dim";
  } else if (parsed.quality === "aug") {
    qualStr = "+";
  }

  const extStr = settings.showExtensions
    ? parsed.extension + parsed.alterations
    : "";

  let bassStr = "";
  if (settings.showSlashBass && parsed.bass) {
    const bassSemitone = NOTE_TO_SEMITONE[parsed.bass];
    const bassInterval = (((bassSemitone - keySemitone) % 12) + 12) % 12;
    const bassDegree = useFlats
      ? INTERVAL_TO_DEGREE_FLAT[bassInterval]
      : INTERVAL_TO_DEGREE_SHARP[bassInterval];
    bassStr = `/${bassDegree}`;
  }

  const nns = `${degree}${qualStr}${extStr}${bassStr}`;

  const diatonicIdx = DIATONIC_MAJOR_OFFSETS.indexOf(interval);
  const isDiatonic =
    diatonicIdx !== -1 &&
    DIATONIC_MAJOR_QUALITIES[diatonicIdx] === parsed.quality;

  let explanation = "";
  if (isDiatonic) {
    explanation = `${parsed.original} is the diatonic ${nns} chord in the key of ${key} (${DIATONIC_QUALITY_LABELS[diatonicIdx]}).`;
  } else if (diatonicIdx !== -1) {
    explanation = `${parsed.original} is built on scale degree ${degree} of ${key}, with a non-diatonic quality (${parsed.quality || "major"}).`;
  } else {
    explanation = `${parsed.original} is a chromatic/borrowed chord relative to the key of ${key} (degree ${degree}).`;
  }

  if (parsed.bass) {
    explanation += ` Inverted with ${parsed.bass} in the bass.`;
  }

  return { nns, degree, explanation, isDiatonic, interval };
}

export function getDiatonicScale(key, settings) {
  const keySemitone = NOTE_TO_SEMITONE[key] ?? 0;
  const preferFlats = FLAT_KEYS.has(key);
  return DIATONIC_MAJOR_OFFSETS.map((offset, idx) => {
    const note = getNoteName(keySemitone + offset, preferFlats);
    const q = DIATONIC_MAJOR_QUALITIES[idx];
    const nnsQ =
      q === "m"
        ? settings.minorStyle === "dash"
          ? "-"
          : "m"
        : q === "dim"
          ? settings.dimStyle === "degree"
            ? "°"
            : "dim"
          : "";
    return {
      degree: `${idx + 1}${nnsQ}`,
      chord: `${note}${q}`,
      label: DIATONIC_QUALITY_LABELS[idx],
    };
  });
}
