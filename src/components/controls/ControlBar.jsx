import React from "react";
import { ALL_KEYS } from "../../constants/musicConstants";

export default function ControlBar({
  originalKey,
  targetKey,
  onOriginalKeyChange,
  onTargetKeyChange,
  keyCandidates,
  onApplyDetectedKey,
  viewMode,
  onViewModeChange,
  practiceMode,
  onTogglePracticeMode,
  onSaveSong,
  onCopyNns,
  onPrint,
}) {
  const isTransposed = originalKey !== targetKey;

  return (
    <section className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm border border-stone-200/90 dark:border-slate-800 rounded-2xl p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-4 shadow-sm print:hidden transition-colors">
      {/* Keys & Transposition */}
      <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
        <div className="flex items-center gap-2 bg-stone-100/80 dark:bg-slate-800/80 p-1.5 rounded-xl border border-stone-200/80 dark:border-slate-700/80">
          {/* Original Key */}
          <div className="flex items-center gap-2 pl-2">
            <label
              htmlFor="original-key"
              className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider"
            >
              Original
            </label>
            <select
              id="original-key"
              value={originalKey}
              onChange={(e) => onOriginalKeyChange(e.target.value)}
              className="text-sm font-mono font-bold rounded-lg px-2.5 py-1.5 bg-white dark:bg-slate-900 text-slate-900 dark:text-white border border-stone-200 dark:border-slate-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer transition-all hover:border-indigo-300 dark:hover:border-indigo-500/60"
            >
              {ALL_KEYS.map((k) => (
                <option key={k} value={k}>
                  {k}
                </option>
              ))}
            </select>
          </div>

          {/* Arrow Divider */}
          <div className="text-slate-400 dark:text-slate-500 px-0.5 select-none">
            <svg
              className="w-4 h-4"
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
          </div>

          {/* Target / Transpose Key */}
          <div className="flex items-center gap-2 pr-1">
            <label
              htmlFor="target-key"
              className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider"
            >
              Transpose
            </label>
            <select
              id="target-key"
              value={targetKey}
              onChange={(e) => onTargetKeyChange(e.target.value)}
              className={`text-sm font-mono font-bold rounded-lg px-2.5 py-1.5 border shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer transition-all ${
                isTransposed
                  ? "bg-indigo-600 text-white border-indigo-600 shadow-indigo-500/25"
                  : "bg-indigo-50/80 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-500/40 hover:bg-indigo-100 dark:hover:bg-indigo-500/25"
              }`}
            >
              {ALL_KEYS.map((k) => (
                <option
                  key={k}
                  value={k}
                  className="text-slate-900 bg-white dark:text-white dark:bg-slate-900"
                >
                  {k}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Auto-detected Key Suggestions */}
        {keyCandidates.length > 0 && keyCandidates[0].key !== originalKey && (
          <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400 bg-amber-50/80 dark:bg-amber-500/10 border border-amber-200/80 dark:border-amber-500/30 rounded-full px-2.5 py-1">
            <svg
              className="w-3.5 h-3.5 text-amber-500"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="font-medium text-amber-800 dark:text-amber-300">
              Detected:
            </span>
            {keyCandidates.slice(0, 2).map((cand) => (
              <button
                key={cand.key}
                onClick={() => onApplyDetectedKey(cand.key)}
                className="font-mono font-bold px-2 py-0.5 rounded-full bg-white dark:bg-slate-800 text-amber-700 dark:text-amber-300 border border-amber-300 dark:border-amber-500/40 hover:bg-amber-500 hover:text-white hover:border-amber-500 active:scale-95 transition-all cursor-pointer"
              >
                {cand.key}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* View Modes & Actions */}
      <div className="flex flex-wrap items-center gap-2">
        {/* Segmented View Mode Switcher */}
        <div className="inline-flex p-1 rounded-xl bg-stone-100/90 dark:bg-slate-800 border border-stone-200/80 dark:border-slate-700 text-xs font-semibold">
          {[
            { id: "chords", label: "Chords" },
            { id: "nns", label: "Nashville" },
            { id: "side-by-side", label: "Side-by-Side" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => onViewModeChange(tab.id)}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                viewMode === tab.id
                  ? "bg-white dark:bg-slate-900 text-indigo-700 dark:text-indigo-300 shadow-sm ring-1 ring-stone-200/80 dark:ring-slate-700"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Practice Mode Toggle */}
        <button
          onClick={onTogglePracticeMode}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl border transition-all active:scale-95 cursor-pointer ${
            practiceMode
              ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white border-transparent shadow-md shadow-indigo-500/25"
              : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-stone-200 dark:border-slate-700 hover:border-violet-300 dark:hover:border-violet-500/60 hover:bg-violet-50/60 dark:hover:bg-slate-700/80"
          }`}
        >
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
              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
            />
          </svg>
          <span>{practiceMode ? "Practice: ON" : "Practice Mode"}</span>
        </button>

        {/* Quick Actions */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={onSaveSong}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-emerald-300 dark:hover:border-emerald-500/60 hover:text-emerald-700 dark:hover:text-emerald-300 hover:bg-emerald-50/60 dark:hover:bg-slate-700/80 active:scale-95 transition-all cursor-pointer"
          >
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
                d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
              />
            </svg>
            <span>Save</span>
          </button>

          <button
            onClick={onCopyNns}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-indigo-300 dark:hover:border-indigo-500/60 hover:text-indigo-700 dark:hover:text-indigo-300 hover:bg-indigo-50/60 dark:hover:bg-slate-700/80 active:scale-95 transition-all cursor-pointer"
          >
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
                d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
              />
            </svg>
            <span>Copy NNS</span>
          </button>

          <button
            onClick={onPrint}
            title="Print chart"
            aria-label="Print chart"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-slate-400 dark:hover:border-slate-500 hover:bg-stone-100 dark:hover:bg-slate-700/80 active:scale-95 transition-all cursor-pointer"
          >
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
                d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
              />
            </svg>
            <span className="hidden sm:inline">Print</span>
          </button>
        </div>
      </div>
    </section>
  );
}
