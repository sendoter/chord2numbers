import React, { useState, useMemo, useEffect } from "react";
import {
  NOTE_TO_SEMITONE,
  SAMPLE_CHART,
  DEFAULT_SETTINGS,
} from "./constants/musicConstants";
import { getDiatonicScale } from "./utils/musicTheory";
import { parseChart, detectKeys, formatPlainText } from "./utils/chartParser";

import Header from "./components/layout/Header";
import ControlBar from "./components/controls/ControlBar";
import EditorPanel from "./components/editor/EditorPanel";
import ExplanationBar from "./components/learning/ExplanationBar";
import DiatonicRefPanel from "./components/learning/DiatonicRefPanel";
import ChartWorkspace from "./components/chart/ChartWorkspace";
import SettingsModal from "./components/modals/SettingsModal";
import LibraryModal from "./components/modals/LibraryModal";
import GuideModal from "./components/modals/GuideModal";

export default function App() {
  const [title, setTitle] = useState("Still");
  const [artist, setArtist] = useState("Hillsong Worship");
  const [rawInput, setRawInput] = useState(SAMPLE_CHART);
  const [originalKey, setOriginalKey] = useState("C");
  const [targetKey, setTargetKey] = useState("C");
  const [viewMode, setViewMode] = useState("side-by-side");
  const [practiceMode, setPracticeMode] = useState(false);
  const [revealedToken, setRevealedToken] = useState(null);
  const [selectedTokenInfo, setSelectedTokenInfo] = useState(null);
  const [showRefPanel, setShowRefPanel] = useState(true);
  const [showEditor, setShowEditor] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const [showLibrary, setShowLibrary] = useState(false);
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [toast, setToast] = useState("");

  const [darkMode, setDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem("nns_dark_mode");
      if (saved !== null) return JSON.parse(saved);
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      localStorage.setItem("nns_dark_mode", JSON.stringify(darkMode));
    } catch {
      // Ignore storage quota issues
    }
  }, [darkMode]);

  const [library, setLibrary] = useState(() => {
    try {
      const saved = localStorage.getItem("nns_studio_library");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("nns_studio_library", JSON.stringify(library));
    } catch {
      // Ignore storage quota issues
    }
  }, [library]);

  const parsedChart = useMemo(() => parseChart(rawInput), [rawInput]);
  const keyCandidates = useMemo(
    () => detectKeys(parsedChart.lines),
    [parsedChart.lines],
  );
  const semitoneShift = useMemo(
    () =>
      (((NOTE_TO_SEMITONE[targetKey] - NOTE_TO_SEMITONE[originalKey]) % 12) +
        12) %
      12,
    [originalKey, targetKey],
  );
  const diatonicScale = useMemo(
    () => getDiatonicScale(targetKey, settings),
    [targetKey, settings],
  );

  const triggerToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2400);
  };

  const handleApplyDetectedKey = (key) => {
    setOriginalKey(key);
    setTargetKey(key);
    triggerToast(`Key set to ${key}`);
  };

  const handleSaveSong = () => {
    const songTitle =
      title.trim() || parsedChart.metadata.title || "Untitled Song";
    const songArtist =
      artist.trim() || parsedChart.metadata.artist || "Unknown Artist";
    const newEntry = {
      id: Date.now().toString(),
      title: songTitle,
      artist: songArtist,
      originalKey,
      rawInput,
      updatedAt: new Date().toLocaleDateString(),
    };
    setLibrary((prev) => [newEntry, ...prev]);
    triggerToast(`Saved "${songTitle}" to Library`);
  };

  const handleLoadSong = (song) => {
    setTitle(song.title || "");
    setArtist(song.artist || "");
    setRawInput(song.rawInput);
    setOriginalKey(song.originalKey || "C");
    setTargetKey(song.originalKey || "C");
    setShowLibrary(false);
    triggerToast(`Loaded "${song.title}"`);
  };

  const handleDeleteSong = (id) => {
    setLibrary((prev) => prev.filter((s) => s.id !== id));
  };

  const handleCopy = (mode) => {
    const chartWithMetadata = {
      ...parsedChart,
      metadata: {
        ...parsedChart.metadata,
        title: title.trim() || parsedChart.metadata.title,
        artist: artist.trim() || parsedChart.metadata.artist,
      },
    };
    const text = formatPlainText(
      chartWithMetadata,
      mode,
      originalKey,
      targetKey,
      semitoneShift,
      settings,
    );
    navigator.clipboard.writeText(text);
    triggerToast(
      mode === "nns"
        ? "Copied Nashville Number chart"
        : "Copied Traditional chord chart",
    );
  };

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors">
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-sm px-4 py-2 rounded-md shadow-lg print:hidden">
          {toast}
        </div>
      )}

      <Header
        showEditor={showEditor}
        onToggleEditor={() => setShowEditor((v) => !v)}
        libraryCount={library.length}
        onOpenLibrary={() => setShowLibrary(true)}
        onOpenGuide={() => setShowGuide(true)}
        onOpenSettings={() => setShowSettings(true)}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((v) => !v)}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-5 space-y-4">
        <ControlBar
          originalKey={originalKey}
          targetKey={targetKey}
          onOriginalKeyChange={(k) => {
            setOriginalKey(k);
            setTargetKey(k);
          }}
          onTargetKeyChange={setTargetKey}
          keyCandidates={keyCandidates}
          onApplyDetectedKey={handleApplyDetectedKey}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          practiceMode={practiceMode}
          onTogglePracticeMode={() => {
            setPracticeMode((v) => !v);
            setRevealedToken(null);
          }}
          onSaveSong={handleSaveSong}
          onCopyNns={() => handleCopy("nns")}
          onPrint={() => window.print()}
        />

        {showEditor && (
          <EditorPanel
            title={title}
            onTitleChange={setTitle}
            artist={artist}
            onArtistChange={setArtist}
            originalKey={originalKey}
            onOriginalKeyChange={(k) => {
              setOriginalKey(k);
              setTargetKey(k);
            }}
            rawInput={rawInput}
            onRawInputChange={setRawInput}
          />
        )}

        <ExplanationBar
          selectedTokenInfo={selectedTokenInfo}
          targetKey={targetKey}
          showRefPanel={showRefPanel}
          onToggleRefPanel={() => setShowRefPanel((v) => !v)}
        />

        {showRefPanel && (
          <DiatonicRefPanel
            targetKey={targetKey}
            diatonicScale={diatonicScale}
          />
        )}

        <ChartWorkspace
          title={title}
          artist={artist}
          parsedChart={parsedChart}
          originalKey={originalKey}
          targetKey={targetKey}
          semitoneShift={semitoneShift}
          viewMode={viewMode}
          settings={settings}
          practiceMode={practiceMode}
          revealedToken={revealedToken}
          onToggleReveal={(id) =>
            setRevealedToken((prev) => (prev === id ? null : id))
          }
          selectedTokenInfo={selectedTokenInfo}
          onSelectTokenInfo={setSelectedTokenInfo}
        />
      </main>

      {showSettings && (
        <SettingsModal
          settings={settings}
          onChange={setSettings}
          onClose={() => setShowSettings(false)}
        />
      )}

      {showLibrary && (
        <LibraryModal
          library={library}
          onLoadSong={handleLoadSong}
          onDeleteSong={handleDeleteSong}
          onClose={() => setShowLibrary(false)}
        />
      )}

      {showGuide && <GuideModal onClose={() => setShowGuide(false)} />}
    </div>
  );
}
