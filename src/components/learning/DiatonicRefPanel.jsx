import React from "react";

export default function DiatonicRefPanel({ targetKey, diatonicScale }) {
  const getCardTheme = (label = "") => {
    const type = label.toLowerCase();
    if (type.includes("minor")) {
      return {
        card: "bg-emerald-50/70 dark:bg-emerald-500/10 border-emerald-200/80 dark:border-emerald-500/30 hover:border-emerald-400 dark:hover:border-emerald-400 hover:shadow-emerald-500/15",
        degree: "text-emerald-700 dark:text-emerald-300",
        pill: "bg-emerald-100/90 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300",
      };
    }
    if (type.includes("diminished")) {
      return {
        card: "bg-amber-50/70 dark:bg-amber-500/10 border-amber-200/80 dark:border-amber-500/30 hover:border-amber-400 dark:hover:border-amber-400 hover:shadow-amber-500/15",
        degree: "text-amber-700 dark:text-amber-300",
        pill: "bg-amber-100/90 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
      };
    }
    return {
      card: "bg-indigo-50/70 dark:bg-indigo-500/10 border-indigo-200/80 dark:border-indigo-500/30 hover:border-indigo-400 dark:hover:border-indigo-400 hover:shadow-indigo-500/15",
      degree: "text-indigo-700 dark:text-indigo-300",
      pill: "bg-indigo-100/90 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300",
    };
  };

  return (
    <section className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm border border-stone-200/90 dark:border-slate-800 rounded-2xl p-4 shadow-sm print:hidden transition-colors">
      {/* Header + Mini Legend */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
            Diatonic Chord Reference
          </h2>
          <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-900 dark:bg-indigo-600 text-white shadow-xs">
            Key of {targetKey}
          </span>
        </div>

        <div className="flex items-center gap-3 text-[10px] font-semibold text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-indigo-500" />
            Major
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            Minor
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-amber-500" />
            Dim
          </span>
        </div>
      </div>

      {/* 7-Chord Grid */}
      <div className="grid grid-cols-4 sm:grid-cols-7 gap-2.5">
        {diatonicScale.map((item) => {
          const theme = getCardTheme(item.label);
          return (
            <div
              key={item.degree}
              title={`${item.degree} — ${item.chord} (${item.label})`}
              className={`group border rounded-xl p-2.5 text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-md cursor-default ${theme.card}`}
            >
              <div
                className={`font-mono text-base font-extrabold tracking-tight transition-transform duration-200 group-hover:scale-110 ${theme.degree}`}
              >
                {item.degree}
              </div>
              <div className="font-mono text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                {item.chord}
              </div>
              <div
                className={`inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full mt-1.5 ${theme.pill}`}
              >
                {item.label.split(" ")[0]}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
