import React, { useState } from "react";
import { ALL_KEYS } from "../../constants/musicConstants";

export default function EditorPanel({
  title,
  onTitleChange,
  artist,
  onArtistChange,
  originalKey,
  onOriginalKeyChange,
  rawInput,
  onRawInputChange,
}) {
  const [importTab, setImportTab] = useState("manual"); // "manual" | "url"
  const [urlInput, setUrlInput] = useState("");
  const [urlStatus, setUrlStatus] = useState(null);

  const handleUrlImport = (e) => {
    e.preventDefault();
    if (!urlInput.trim()) return;
    setUrlStatus({
      type: "error",
      message:
        "Direct browser fetching from sites like Ultimate Guitar or Worship Together is blocked by CORS and dynamic rendering. Paste the chord chart text in the Manual tab, or connect a backend/serverless proxy adapter to enable live scraping.",
    });
  };

  return (
    <section className="bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 rounded-md overflow-hidden print:hidden transition-colors">
      <div className="flex border-b border-stone-200 dark:border-slate-800 bg-stone-50 dark:bg-slate-800/60">
        <button
          onClick={() => setImportTab("manual")}
          className={`px-4 py-2 text-xs font-medium transition-colors ${
            importTab === "manual"
              ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border-r border-stone-200 dark:border-slate-800"
              : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
          }`}
        >
          Manual Input / Edit
        </button>

        {/* Temporarily disabled until a backend/proxy is set up */}
        <button
          type="button"
          disabled
          title="Temporarily unavailable while a proxy backend is pending"
          className="px-4 py-2 text-xs font-medium flex items-center gap-1.5 text-slate-400 dark:text-slate-500 cursor-not-allowed opacity-75"
        >
          <span>Import from URL</span>
          <span className="text-[10px] font-semibold uppercase tracking-wide px-1.5 py-0.5 rounded bg-stone-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400">
            Soon
          </span>
        </button>
      </div>

      {importTab === "manual" ? (
        <div className="p-4 space-y-3">
          {/* Metadata Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            <div className="sm:col-span-5">
              <label className="block text-[11px] font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-1">
                Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => onTitleChange(e.target.value)}
                placeholder="Song title..."
                className="w-full text-sm px-3 py-1.5 border border-stone-300 dark:border-slate-700 rounded bg-stone-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="sm:col-span-5">
              <label className="block text-[11px] font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-1">
                Artist
              </label>
              <input
                type="text"
                value={artist}
                onChange={(e) => onArtistChange(e.target.value)}
                placeholder="Artist or songwriter..."
                className="w-full text-sm px-3 py-1.5 border border-stone-300 dark:border-slate-700 rounded bg-stone-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[11px] font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-1">
                Key
              </label>
              <select
                value={originalKey}
                onChange={(e) => onOriginalKeyChange(e.target.value)}
                className="w-full text-sm font-mono font-semibold px-2.5 py-1.5 border border-stone-300 dark:border-slate-700 rounded bg-stone-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {ALL_KEYS.map((k) => (
                  <option key={k} value={k}>
                    {k}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Chords / Lyrics Textarea */}
          <div className="space-y-1">
            <label className="block text-[11px] font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Chords / Lyrics
            </label>
            <textarea
              value={rawInput}
              onChange={(e) => onRawInputChange(e.target.value)}
              rows={10}
              className="w-full font-mono text-sm p-3 border border-stone-300 dark:border-slate-700 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-stone-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
              placeholder="Paste your chord chart and lyrics here..."
            />
          </div>
        </div>
      ) : (
        <form onSubmit={handleUrlImport} className="p-4 space-y-3">
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Supports adapter hooks for Ultimate Guitar, Worship Together, and
            similar sites.
          </p>
          <div className="flex gap-2">
            <input
              type="url"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="https://tabs.ultimate-guitar.com/..."
              className="flex-1 text-sm px-3 py-2 border border-stone-300 dark:border-slate-700 rounded bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium bg-slate-900 dark:bg-indigo-600 text-white rounded hover:bg-slate-800 dark:hover:bg-indigo-500 transition-colors"
            >
              Fetch Chart
            </button>
          </div>
          {urlStatus && (
            <div className="text-xs p-3 rounded border bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800/60 text-amber-900 dark:text-amber-200">
              {urlStatus.message}
            </div>
          )}
        </form>
      )}
    </section>
  );
}
