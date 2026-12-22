import {
  ALL_KEYS,
  NOTE_TO_SEMITONE,
  DIATONIC_MAJOR_OFFSETS,
  DIATONIC_MAJOR_QUALITIES,
} from "../constants/musicConstants";
import { parseChord, transposeChord, chordToNashville } from "./musicTheory";

export function isSectionHeader(line) {
  const trimmed = line.trim();
  if (!trimmed) return false;
  if (/^\[.+\]$/.test(trimmed)) return true;
  if (
    /^(verse|chorus|bridge|pre-?chorus|intro|outro|tag|interlude|ending|turnaround|vamp|coda)\b.*:?$/i.test(
      trimmed,
    )
  ) {
    return true;
  }
  return false;
}

export function isChordLine(line) {
  const trimmed = line.trim();
  if (!trimmed || isSectionHeader(trimmed)) return false;
  const tokens = trimmed.split(/\s+/);
  let chordCount = 0;
  let validTokenCount = 0;

  for (const t of tokens) {
    if (/^[|()\-–—\/\.x\d]+$/i.test(t) && t.length <= 3) continue;
    validTokenCount++;
    if (parseChord(t)) chordCount++;
  }
  if (validTokenCount === 0) return false;
  if (validTokenCount === 1 && tokens[0] === "A") return true;
  return chordCount / validTokenCount >= 0.6;
}

export function parseChart(rawText) {
  const lines = rawText.split(/\r?\n/);
  const metadata = { title: "", artist: "", key: "" };
  const parsedLines = [];

  for (const line of lines) {
    const titleMatch = line.match(/^Title:\s*(.+)$/i);
    if (titleMatch) {
      metadata.title = titleMatch[1].trim();
      continue;
    }
    const artistMatch = line.match(/^Artist:\s*(.+)$/i);
    if (artistMatch) {
      metadata.artist = artistMatch[1].trim();
      continue;
    }
    const keyMatch = line.match(/^Key:\s*([A-G][#b]?)/i);
    if (keyMatch && NOTE_TO_SEMITONE[keyMatch[1]] !== undefined) {
      metadata.key = keyMatch[1];
      continue;
    }

    if (isSectionHeader(line)) {
      parsedLines.push({ type: "section", text: line.trim() });
    } else if (isChordLine(line)) {
      const tokens = [];
      const regex = /\S+/g;
      let match;
      while ((match = regex.exec(line)) !== null) {
        const raw = match[0];
        const parsed = parseChord(raw);
        tokens.push({ raw, index: match.index, parsed });
      }
      parsedLines.push({ type: "chords", raw: line, tokens });
    } else {
      parsedLines.push({ type: "lyric", text: line });
    }
  }

  return { metadata, lines: parsedLines };
}

export function detectKeys(parsedLines) {
  const chords = [];
  parsedLines.forEach((l) => {
    if (l.type === "chords") {
      l.tokens.forEach((t) => {
        if (t.parsed) chords.push(t.parsed);
      });
    }
  });
  if (chords.length === 0) return [];

  const scores = ALL_KEYS.map((key) => {
    const keySemitone = NOTE_TO_SEMITONE[key];
    let score = 0;
    chords.forEach((c, idx) => {
      const rootSemitone = NOTE_TO_SEMITONE[c.root];
      const interval = (((rootSemitone - keySemitone) % 12) + 12) % 12;
      const dIdx = DIATONIC_MAJOR_OFFSETS.indexOf(interval);
      if (dIdx !== -1 && DIATONIC_MAJOR_QUALITIES[dIdx] === c.quality) {
        score += 3;
        if (dIdx === 0) score += 1;
        if (dIdx === 3 || dIdx === 4) score += 0.5;
      } else if (dIdx !== -1) {
        score += 0.5;
      } else {
        score -= 2;
      }
      if (idx === 0 && interval === 0) score += 2;
      if (idx === chords.length - 1 && interval === 0) score += 2.5;
    });
    return { key, score };
  });

  return scores.sort((a, b) => b.score - a.score).slice(0, 4);
}

export function formatPlainText(
  parsedChart,
  mode,
  originalKey,
  targetKey,
  semitoneShift,
  settings,
) {
  const linesOut = [];
  if (parsedChart.metadata.title)
    linesOut.push(`Title: ${parsedChart.metadata.title}`);
  if (parsedChart.metadata.artist)
    linesOut.push(`Artist: ${parsedChart.metadata.artist}`);
  linesOut.push(`Key: ${targetKey}`);
  linesOut.push("");

  parsedChart.lines.forEach((line) => {
    if (line.type === "section") {
      linesOut.push(line.text);
    } else if (line.type === "lyric") {
      linesOut.push(line.text);
    } else if (line.type === "chords") {
      let out = "";
      line.tokens.forEach((t) => {
        while (out.length < t.index) out += " ";
        if (!t.parsed) {
          out += t.raw;
        } else if (mode === "nns") {
          out += chordToNashville(t.parsed, originalKey, settings).nns;
        } else {
          out += transposeChord(t.parsed, semitoneShift, targetKey);
        }
      });
      linesOut.push(out);
    }
  });
  return linesOut.join("\n");
}
