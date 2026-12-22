import React from "react";

export default function ExplanationBar({
  selectedTokenInfo,
  targetKey,
  showRefPanel,
  onToggleRefPanel,
}) {
  return (
    <section className="bg-gradient-to-r from-indigo-50/90 via-violet-50/70 to-indigo-50/90 dark:from-indigo-950/50 dark:via-slate-900/90 dark:to-violet-950/40 border border-indigo-200/80 dark:border-indigo-500/30 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs shadow-sm print:hidden transition-colors">
      {selectedTokenInfo ? (
        <div className="flex items-center gap-2.5 flex-wrap min-w-0">
          {/* Chord -> NNS Visual Flow */}
          <div className="inline-flex items-center gap-1.5 bg-white/80 dark:bg-slate-900/80 p-1 rounded-xl border border-indigo-200/70 dark:border-indigo-500/30 shadow-xs">
            <span className="font-mono font-bold text-slate-900 dark:text-white bg-stone-100 dark:bg-slate-800 px-2.5 py-0.5 rounded-lg">
              {selectedTokenInfo.chord}
            </span>
            <svg
              className="w-3.5 h-3.5 text-indigo-400 dark:text-indigo-500 shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
            <span className="font-mono font-bold text-white bg-gradient-to-r from-indigo-600 to-violet-600 px-2.5 py-0.5 rounded-lg shadow-xs">
              {selectedTokenInfo.nns}
            </span>
          </div>

          {/* Explanation Text */}
          <span className="text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
            {selectedTokenInfo.explanation}
          </span>
        </div>
      ) : (
        <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
          <span className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </span>
          <span>
            Hover or click any chord or Nashville Number below to see how it
            relates to the key of{" "}
            <strong className="font-mono font-bold text-indigo-700 dark:text-indigo-300 bg-white/80 dark:bg-slate-800 px-1.5 py-0.5 rounded-md border border-indigo-200/70 dark:border-indigo-500/30">
              {targetKey}
            </strong>
            .
          </span>
        </div>
      )}

      {/* Toggle Key Reference Button */}
      <button
        onClick={onToggleRefPanel}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 dark:bg-slate-800/90 text-indigo-700 dark:text-indigo-300 font-semibold border border-indigo-200/80 dark:border-indigo-500/30 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 dark:hover:bg-indigo-600 dark:hover:text-white active:scale-95 transition-all shrink-0 cursor-pointer shadow-xs"
      >
        <span>
          {showRefPanel ? "Hide Key Reference" : "Show Key Reference"}
        </span>
        <svg
          className={`w-3.5 h-3.5 transition-transform duration-200 ${
            showRefPanel ? "rotate-180" : "rotate-0"
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>
    </section>
  );
}
