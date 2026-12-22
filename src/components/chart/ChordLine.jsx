import React from "react";
import { transposeChord, chordToNashville } from "../../utils/musicTheory";

export default function ChordLine({
  line,
  mode,
  lineIdx,
  originalKey,
  targetKey,
  semitoneShift,
  settings,
  practiceMode,
  revealedToken,
  onToggleReveal,
  selectedTokenInfo,
  onSelectTokenInfo,
}) {
  let cursor = 0;
  const segments = [];

  line.tokens.forEach((t, tIdx) => {
    if (t.index > cursor) {
      segments.push(
        <span key={`sp-${tIdx}`}>{"\u00A0".repeat(t.index - cursor)}</span>,
      );
    }

    const tokenId = `${lineIdx}-${tIdx}`;
    const transposed = t.parsed
      ? transposeChord(t.parsed, semitoneShift, targetKey)
      : t.raw;
    const nnsInfo = t.parsed
      ? chordToNashville(t.parsed, originalKey, settings)
      : {
          nns: t.raw,
          explanation: "Unrecognized token — check spelling.",
          isDiatonic: false,
        };

    const isRevealed = revealedToken === tokenId;
    const displayText =
      mode === "nns"
        ? practiceMode && isRevealed
          ? transposed
          : nnsInfo.nns
        : transposed;

    const info = {
      chord: transposed,
      nns: nnsInfo.nns,
      explanation: nnsInfo.explanation,
      isDiatonic: nnsInfo.isDiatonic,
    };

    const handleInteract = () => {
      onSelectTokenInfo(info);
      if (practiceMode && mode === "nns") {
        onToggleReveal(tokenId);
      }
    };

    const isSelected =
      selectedTokenInfo &&
      selectedTokenInfo.chord === transposed &&
      selectedTokenInfo.nns === nnsInfo.nns;

    segments.push(
      <button
        key={`tk-${tIdx}`}
        type="button"
        onClick={handleInteract}
        onMouseEnter={() => onSelectTokenInfo(info)}
        title={
          mode === "nns"
            ? `Click for details (${transposed})`
            : `Click for details (${nnsInfo.nns})`
        }
        className={`inline-block font-mono font-semibold rounded px-1 transition-colors cursor-pointer ${
          !t.parsed
            ? "bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-200 border border-amber-300 dark:border-amber-700"
            : mode === "nns"
              ? isSelected
                ? "bg-indigo-600 dark:bg-indigo-500 text-white"
                : "text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/60"
              : isSelected
                ? "bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-900"
                : "text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-700"
        }`}
      >
        {displayText}
      </button>,
    );

    cursor = t.index + t.raw.length;
  });

  return (
    <div className="font-mono text-sm leading-6 whitespace-pre overflow-x-auto min-h-[1.5rem]">
      {segments}
    </div>
  );
}
