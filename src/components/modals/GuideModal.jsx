import React from "react";

export default function GuideModal({ onClose }) {
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 dark:bg-slate-950/70 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 rounded-md border border-stone-200 dark:border-slate-800 max-w-lg w-full p-5 space-y-4 shadow-xl max-h-[85vh] overflow-y-auto transition-colors">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Nashville Number System Guide
          </h3>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 dark:text-slate-500 dark:hover:text-slate-200 text-sm transition-colors"
          >
            Close
          </button>
        </div>
        <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <p>
            The{" "}
            <strong className="text-slate-900 dark:text-slate-100">
              Nashville Number System (NNS)
            </strong>{" "}
            replaces chord letter names with numbers representing each
            chord&apos;s scale degree relative to the key. Once you know the
            numbers, you can play the same chart in any key.
          </p>
          <div className="bg-stone-50 dark:bg-slate-800 border border-stone-200 dark:border-slate-700 rounded p-3 font-mono text-xs text-slate-800 dark:text-slate-200">
            <div className="font-semibold mb-1 text-slate-900 dark:text-slate-100">
              Standard Major Key Pattern:
            </div>
            <div>
              1 (Maj) · 2m (min) · 3m (min) · 4 (Maj) · 5 (Maj) · 6m (min) ·
              7dim
            </div>
          </div>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong className="text-slate-900 dark:text-slate-100">
                Slash Chords:
              </strong>{" "}
              Written as{" "}
              <code className="font-mono text-slate-900 dark:text-slate-100">
                Chord/Bass
              </code>{" "}
              (e.g.,{" "}
              <code className="font-mono text-slate-900 dark:text-slate-100">
                G/B
              </code>{" "}
              in G is{" "}
              <code className="font-mono text-indigo-700 dark:text-indigo-400">
                1/3
              </code>
              ).
            </li>
            <li>
              <strong className="text-slate-900 dark:text-slate-100">
                Extensions:
              </strong>{" "}
              Kept after the number (e.g.,{" "}
              <code className="font-mono text-slate-900 dark:text-slate-100">
                Dsus4
              </code>{" "}
              in G is{" "}
              <code className="font-mono text-indigo-700 dark:text-indigo-400">
                5sus4
              </code>
              ).
            </li>
            <li>
              <strong className="text-slate-900 dark:text-slate-100">
                Borrowed Chords:
              </strong>{" "}
              Chromatic roots use flats or sharps relative to the major scale
              (e.g.,{" "}
              <code className="font-mono text-slate-900 dark:text-slate-100">
                Bb
              </code>{" "}
              in C is{" "}
              <code className="font-mono text-indigo-700 dark:text-indigo-400">
                b7
              </code>
              ).
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
