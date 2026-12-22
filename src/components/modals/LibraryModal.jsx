import React, { useState } from "react";

export default function LibraryModal({
  library,
  onLoadSong,
  onDeleteSong,
  onClose,
}) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredLibrary = library.filter(
    (s) =>
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.artist.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 dark:bg-slate-950/70 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 rounded-md border border-stone-200 dark:border-slate-800 max-w-lg w-full p-5 space-y-4 shadow-xl max-h-[80vh] flex flex-col transition-colors">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Saved Song Library
          </h3>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 dark:text-slate-500 dark:hover:text-slate-200 text-sm transition-colors"
          >
            Close
          </button>
        </div>

        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search saved songs..."
          className="w-full text-sm px-3 py-1.5 border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <div className="overflow-y-auto space-y-2 flex-1">
          {filteredLibrary.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400 text-center py-6">
              No saved songs yet. Click{" "}
              <strong className="text-slate-700 dark:text-slate-200">
                Save
              </strong>{" "}
              in the toolbar to store the current chart locally.
            </p>
          ) : (
            filteredLibrary.map((song) => (
              <div
                key={song.id}
                className="flex items-center justify-between p-3 border border-stone-200 dark:border-slate-800 rounded hover:bg-stone-50 dark:hover:bg-slate-800/70 transition-colors"
              >
                <button
                  onClick={() => onLoadSong(song)}
                  className="text-left flex-1 min-w-0"
                >
                  <div className="font-medium text-sm text-slate-900 dark:text-slate-100 truncate">
                    {song.title}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {song.artist} · Key of {song.originalKey} · {song.updatedAt}
                  </div>
                </button>
                <button
                  onClick={() => onDeleteSong(song.id)}
                  className="text-xs text-red-600 dark:text-red-400 hover:underline ml-3"
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
