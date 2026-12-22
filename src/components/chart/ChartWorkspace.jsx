import React from "react";
import ChordLine from "./ChordLine";

export default function ChartWorkspace({
  title,
  artist,
  parsedChart,
  originalKey,
  targetKey,
  semitoneShift,
  viewMode,
  settings,
  practiceMode,
  revealedToken,
  onToggleReveal,
  selectedTokenInfo,
  onSelectTokenInfo,
}) {
  const displayTitle = title || parsedChart.metadata.title || "Untitled Song";
  const displayArtist = artist || parsedChart.metadata.artist;

  const renderLines = (mode, keyPrefix) =>
    parsedChart.lines.map((line, i) => {
      if (line.type === "section") {
        return (
          <div
            key={`${keyPrefix}-${i}`}
            className="font-semibold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-300 print:text-slate-500 pt-4 pb-1"
          >
            {line.text}
          </div>
        );
      }
      if (line.type === "chords") {
        return (
          <div key={`${keyPrefix}-${i}`}>
            <ChordLine
              line={line}
              mode={mode}
              lineIdx={i}
              originalKey={originalKey}
              targetKey={targetKey}
              semitoneShift={semitoneShift}
              settings={settings}
              practiceMode={practiceMode}
              revealedToken={revealedToken}
              onToggleReveal={onToggleReveal}
              selectedTokenInfo={selectedTokenInfo}
              onSelectTokenInfo={onSelectTokenInfo}
            />
          </div>
        );
      }
      return (
        <div
          key={`${keyPrefix}-${i}`}
          className="font-mono text-sm text-slate-800 dark:text-slate-200 print:text-slate-800 whitespace-pre overflow-x-auto min-h-[1.25rem]"
        >
          {line.text}
        </div>
      );
    });

  return (
    <section className="bg-white dark:bg-slate-900 print:bg-white border border-stone-200 dark:border-slate-700 print:border-stone-200 rounded-md overflow-hidden shadow-sm transition-colors">
      {/* Chart Header */}
      <div className="px-6 py-4 border-b border-stone-200 dark:border-slate-700 print:border-stone-200 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white print:text-slate-900">
            {displayTitle}
          </h2>
          {displayArtist && (
            <p className="text-sm text-slate-500 dark:text-slate-300 print:text-slate-500">
              {displayArtist}
            </p>
          )}
        </div>
        <div className="text-sm font-mono text-slate-700 dark:text-slate-300 print:text-slate-700">
          Key:{" "}
          <span className="font-bold text-slate-900 dark:text-white print:text-slate-900">
            {targetKey}
          </span>
          {originalKey !== targetKey && (
            <span className="text-xs text-slate-400 dark:text-slate-400 ml-2">
              (Original: {originalKey})
            </span>
          )}
        </div>
      </div>

      {/* Chart Body */}
      <div className="p-6">
        {viewMode === "side-by-side" ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-300 mb-3 pb-1 border-b border-stone-200 dark:border-slate-700 print:border-stone-200">
                Traditional Chords ({targetKey})
              </div>
              <div className="space-y-0.5">{renderLines("chords", "t")}</div>
            </div>

            <div>
              <div className="text-xs font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-300 mb-3 pb-1 border-b border-indigo-200 dark:border-indigo-700/80 print:border-indigo-100">
                Nashville Numbers (Key of {targetKey})
                {practiceMode && (
                  <span className="ml-2 text-indigo-700 dark:text-indigo-200 normal-case">
                    — Click any number to peek
                  </span>
                )}
              </div>
              <div className="space-y-0.5">{renderLines("nns", "n")}</div>
            </div>
          </div>
        ) : (
          <div className="space-y-0.5 max-w-3xl">
            {renderLines(viewMode === "nns" ? "nns" : "chords", "s")}
          </div>
        )}
      </div>
    </section>
  );
}
