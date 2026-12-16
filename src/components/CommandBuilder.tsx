"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Sliders, Terminal } from "lucide-react";

interface FlagOption {
  flag: string;
  label: string;
  description: string;
  defaultOn?: boolean;
}

const FLAG_OPTIONS: FlagOption[] = [
  {
    flag: "-new_theme",
    label: "New Theme",
    description: "Activate modern left/right sidebar & cover styling",
    defaultOn: true,
  },
  {
    flag: "-podcasts_off",
    label: "Hide Podcasts",
    description: "Strip podcasts, episodes & audiobooks from Home",
  },
  {
    flag: "-adsections_off",
    label: "Hide Ad Sections",
    description: "Remove promotional curated sections from Home",
    defaultOn: true,
  },
  {
    flag: "-canvashome_off",
    label: "Hide Canvas",
    description: "Remove HomeFeedBaselineSectionData canvas cards",
  },
  {
    flag: "-block_update_on",
    label: "Block Updates",
    description: "Prevent Spotify auto-updates from overwriting patches",
    defaultOn: true,
  },
  {
    flag: "-lyrics_stat spotify",
    label: "Static Lyrics",
    description: "Apply the classic Spotify static color lyrics theme",
  },
  {
    flag: "-start_spoti",
    label: "Auto Launch",
    description: "Launch Spotify immediately after patching completes",
  },
  {
    flag: "-premium",
    label: "Premium Mode",
    description: "Skip ad-blocking patches (for active Premium accounts)",
  },
];

export function CommandBuilder() {
  const [selected, setSelected] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const opt of FLAG_OPTIONS) {
      initial[opt.flag] = Boolean(opt.defaultOn);
    }
    return initial;
  });
  const [useMirror, setUseMirror] = useState(false);
  const [copied, setCopied] = useState(false);

  const activeFlags = FLAG_OPTIONS.filter((o) => selected[o.flag]).map(
    (o) => o.flag
  );
  const baseUrl = useMirror
    ? "https://cdn.jsdelivr.net/gh/Athulpk2005/Freelify@main/run.ps1"
    : "https://raw.githubusercontent.com/Athulpk2005/Freelify/refs/heads/main/run.ps1";

  const fullFlags = [
    ...(useMirror ? ["-m"] : []),
    ...activeFlags,
  ].join(" ");

  const command = `iex "& { $(iwr -useb '${baseUrl}') }${
    fullFlags ? ` ${fullFlags}` : ""
  }"`;

  const toggle = (flag: string) => {
    setSelected((prev) => ({ ...prev, [flag]: !prev[flag] }));
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <motion.section
      id="builder"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className="mx-auto mt-24 max-w-6xl px-5"
    >
      <div className="glass-card rounded-3xl p-6 sm:p-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#00ff66]/30 bg-[#00ff66]/10 px-3 py-1 text-xs font-semibold text-[#00ff66]">
              <Sliders className="h-3.5 w-3.5" />
              Interactive Command Builder
            </div>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Customize your PowerShell install
            </h2>
            <p className="mt-1.5 text-sm text-zinc-400">
              Toggle the flags you want and copy a single PowerShell command.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setUseMirror((m) => !m)}
            className={`inline-flex items-center gap-2 self-start rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
              useMirror
                ? "border-[#00ff66]/50 bg-[#00ff66]/15 text-[#00ff66]"
                : "border-white/10 bg-white/5 text-zinc-300 hover:border-white/20"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                useMirror ? "bg-[#00ff66]" : "bg-zinc-500"
              }`}
            />
            jsDelivr Mirror (-m)
          </button>
        </div>

        <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {FLAG_OPTIONS.map((opt) => {
            const on = Boolean(selected[opt.flag]);
            return (
              <motion.button
                key={opt.flag}
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={() => toggle(opt.flag)}
                className={`flex flex-col items-start rounded-2xl border p-4 text-left transition ${
                  on
                    ? "border-[#00ff66]/50 bg-[#00ff66]/10 shadow-[0_0_24px_-10px_rgba(0,255,102,0.5)]"
                    : "border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]"
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span className="text-sm font-semibold text-white">
                    {opt.label}
                  </span>
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-md border text-[11px] transition ${
                      on
                        ? "border-[#00ff66] bg-[#00ff66] text-[#041209]"
                        : "border-white/20 bg-transparent text-transparent"
                    }`}
                  >
                    <Check className="h-3.5 w-3.5 stroke-[3]" />
                  </span>
                </div>
                <code className="mt-1 font-mono text-[11px] text-[#00ff66]/80">
                  {opt.flag}
                </code>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                  {opt.description}
                </p>
              </motion.button>
            );
          })}
        </div>

        <div className="mt-7 rounded-2xl border border-white/10 bg-[#040705] p-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400">
              <Terminal className="h-3.5 w-3.5 text-[#00ff66]" />
              PowerShell 5.1+
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#00ff66]/15 px-3 py-1.5 text-xs font-semibold text-[#00ff66] transition hover:bg-[#00ff66]/25"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy Command
                </>
              )}
            </button>
          </div>
          <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-zinc-200 sm:text-sm">
            <code>{command}</code>
          </pre>
        </div>
      </div>
    </motion.section>
  );
}
