import React from "react";

export default function SettingsModal({ settings, onChange, onClose }) {
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 dark:bg-slate-950/70 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 rounded-md border border-stone-200 dark:border-slate-800 max-w-md w-full p-5 space-y-4 shadow-xl transition-colors">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            NNS Notation Settings
          </h3>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 dark:text-slate-500 dark:hover:text-slate-200 text-sm transition-colors"
          >
            Close
          </button>
        </div>

        <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
          <div className="flex items-center justify-between">
            <span>Minor chord symbol</span>
            <select
              value={settings.minorStyle}
              onChange={(e) =>
                onChange((s) => ({ ...s, minorStyle: e.target.value }))
              }
              className="border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded px-2 py-1 font-mono text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="m">6m</option>
              <option value="dash">6-</option>
            </select>
          </div>

          <div className="flex items-center justify-between">
            <span>Diminished symbol</span>
            <select
              value={settings.dimStyle}
              onChange={(e) =>
                onChange((s) => ({ ...s, dimStyle: e.target.value }))
              }
              className="border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded px-2 py-1 font-mono text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="dim">7dim</option>
              <option value="degree">7°</option>
            </select>
          </div>

          <div className="flex items-center justify-between">
            <span>Chromatic accidentals</span>
            <select
              value={settings.accidentalStyle}
              onChange={(e) =>
                onChange((s) => ({ ...s, accidentalStyle: e.target.value }))
              }
              className="border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded px-2 py-1 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="auto">Auto (match key)</option>
              <option value="flat">Prefer flats (b3, b7)</option>
              <option value="sharp">Prefer sharps (#4, #5)</option>
            </select>
          </div>

          <label className="flex items-center justify-between cursor-pointer">
            <span>Show extensions (7, maj7, sus4)</span>
            <input
              type="checkbox"
              checked={settings.showExtensions}
              onChange={(e) =>
                onChange((s) => ({ ...s, showExtensions: e.target.checked }))
              }
              className="accent-indigo-600 dark:accent-indigo-500"
            />
          </label>

          <label className="flex items-center justify-between cursor-pointer">
            <span>Show slash bass degrees (1/3)</span>
            <input
              type="checkbox"
              checked={settings.showSlashBass}
              onChange={(e) =>
                onChange((s) => ({ ...s, showSlashBass: e.target.checked }))
              }
              className="accent-indigo-600 dark:accent-indigo-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
}
