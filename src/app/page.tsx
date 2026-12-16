"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Archive,
  ArrowRight,
  Check,
  Coffee,
  Copy,
  Cpu,
  Download,
  EyeOff,
  FileCode2,
  Globe,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Terminal,
} from "lucide-react";
import { CommandBuilder } from "@/components/CommandBuilder";
import { FaqSection } from "@/components/FaqSection";
import { InstallSteps } from "@/components/InstallSteps";

const HERO_COMMAND = `iex "& { $(iwr -useb 'https://raw.githubusercontent.com/Athulpk2005/Freelify/refs/heads/main/run.ps1') } -new_theme"`;

const BAT_DOWNLOADS = [
  {
    name: "New Theme",
    desc: "Recommended desktop install",
    path: "Install_New_theme.bat",
    filename: "Install_New_theme.bat",
  },
  {
    name: "Auto Install",
    desc: "Unattended full setup",
    path: "scripts/Install_Auto.bat",
    filename: "Install_Auto.bat",
  },
  {
    name: "Premium Mode",
    desc: "Theme & tweaks without ad-block",
    path: "scripts/Install_Prem.bat",
    filename: "Install_Prem.bat",
  },
  {
    name: "Uninstall",
    desc: "Restore stock Spotify backups",
    path: "Uninstall.bat",
    filename: "Uninstall.bat",
  },
];

const LAYERS = [
  {
    icon: Cpu,
    title: "Native PE Binary Patching",
    desc: "Patches x64 & ARM64 ad-slot predicates and receiver endpoints directly inside Spotify.dll & Spotify.exe, with verified rollback safety.",
  },
  {
    icon: FileCode2,
    title: "Web Bundle & V8 Extraction",
    desc: "Extracts __webpack_modules__ from v8_context_snapshot.bin and applies version-gated regex patches to xpui.js & xpui.css.",
  },
  {
    icon: Sparkles,
    title: "Remote Experiment Overrides",
    desc: "Hooks getRemoteConfigResolver to disable InAppMessaging upsell modals and unlock selected experimental Spotify UI features.",
  },
  {
    icon: EyeOff,
    title: "Home Feed API Filtering",
    desc: "Intercepts Pathfinder & recommendation responses to cleanly strip podcasts, ad-like curated rows, and canvas cards.",
  },
  {
    icon: Globe,
    title: "34-Language Installer",
    desc: "Auto-detects Windows locale with full support across 34 languages, x86/x64/ARM64 detection, and Microsoft Store cleanup.",
  },
  {
    icon: RotateCcw,
    title: "Reversible .bak Backups",
    desc: "Every modified binary and xpui.spa is backed up before patching—run Uninstall.bat anytime to restore stock Spotify.",
  },
];

export default function HomePage() {
  const [copiedHero, setCopiedHero] = useState(false);
  const [downloadingBat, setDownloadingBat] = useState<string | null>(null);

  const copyHero = async () => {
    await navigator.clipboard.writeText(HERO_COMMAND);
    setCopiedHero(true);
    setTimeout(() => setCopiedHero(false), 1800);
  };

  const downloadBat = async (bat: (typeof BAT_DOWNLOADS)[number]) => {
    setDownloadingBat(bat.name);
    const sources = [
      `https://cdn.jsdelivr.net/gh/Athulpk2005/Freelify@main/${bat.path}`,
      `https://raw.githubusercontent.com/Athulpk2005/Freelify/main/${bat.path}`,
    ];
    try {
      for (const url of sources) {
        try {
          const res = await fetch(url, { cache: "no-store" });
          if (!res.ok) continue;
          const text = await res.text();
          const blob = new Blob([text], { type: "application/octet-stream" });
          const blobUrl = URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = blobUrl;
          link.download = bat.filename;
          document.body.appendChild(link);
          link.click();
          link.remove();
          URL.revokeObjectURL(blobUrl);
          return;
        } catch {
          // try next mirror
        }
      }
      window.open(sources[0], "_blank", "noopener,noreferrer");
    } finally {
      setTimeout(() => setDownloadingBat(null), 900);
    }
  };

  return (
    <div className="pb-12">
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-5 pt-14 sm:pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="flex flex-col items-center text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#00ff66]/30 bg-[#00ff66]/10 px-3.5 py-1 text-xs font-semibold text-[#00ff66]">
            <ShieldCheck className="h-3.5 w-3.5" />
            v1.0.0 • Windows 7–11 (x86 / x64 / ARM64)
          </div>

          <motion.img
            src="/assets/logo-gradient.png"
            alt="Freelify Green Gradient Logo"
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-7 h-24 w-auto object-contain drop-shadow-[0_0_40px_rgba(0,255,102,0.35)] sm:h-32"
          />

          <h1 className="mt-6 max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
            Pure music.{" "}
            <span className="bg-gradient-to-r from-[#1db954] via-[#00ff66] to-[#9dffbe] bg-clip-text text-transparent">
              Zero interruptions.
            </span>
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            Freelify is a modern, open-source patcher for the official Spotify
            Windows desktop client—eliminating audio, video, and banner ads
            while unlocking themes and clean Home feed controls.
          </p>

          {/* One-line PowerShell installer */}
          <div className="glass-card mt-8 w-full max-w-3xl rounded-2xl p-3.5 text-left">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#00ff66]/15 text-[#00ff66]">
                  <Terminal className="h-4 w-4" />
                </span>
                <code className="truncate font-mono text-xs text-zinc-200 sm:text-sm">
                  {HERO_COMMAND}
                </code>
              </div>
              <button
                type="button"
                onClick={copyHero}
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#1db954] to-[#00ff66] px-4 py-2.5 text-xs font-bold text-[#041209] shadow-[0_0_24px_-4px_rgba(0,255,102,0.6)] transition hover:brightness-110"
              >
                {copiedHero ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy PowerShell
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/versions"
              className="inline-flex items-center gap-2 rounded-xl border border-[#00ff66]/40 bg-[#00ff66]/10 px-5 py-2.5 text-sm font-semibold text-[#00ff66] transition hover:bg-[#00ff66]/20"
            >
              <Archive className="h-4 w-4" />
              Browse Spotify Versions
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="#builder"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-semibold text-zinc-200 transition hover:border-white/25 hover:text-white"
            >
              Custom Command Builder
            </a>
            <a
              href="https://buymeacoffee.com/athulpk"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-amber-400/35 bg-amber-400/10 px-5 py-2.5 text-sm font-semibold text-amber-300 transition hover:border-amber-400/60 hover:bg-amber-400/20"
            >
              <Coffee className="h-4 w-4" />
              Buy me a coffee
            </a>
          </div>
        </motion.div>

        {/* Quick .bat Downloads */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {BAT_DOWNLOADS.map((bat) => (
            <button
              key={bat.name}
              type="button"
              onClick={() => downloadBat(bat)}
              className="glass-card glass-card-hover group flex items-center justify-between rounded-2xl p-4 text-left"
            >
              <div>
                <p className="text-sm font-semibold text-white group-hover:text-[#00ff66]">
                  {bat.name}
                </p>
                <p className="mt-0.5 text-xs text-zinc-400">
                  {downloadingBat === bat.name ? "Downloading..." : bat.desc}
                </p>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-300 transition group-hover:border-[#00ff66]/40 group-hover:text-[#00ff66]">
                <Download className="h-4 w-4" />
              </span>
            </button>
          ))}
        </motion.div>
      </section>

      {/* Step-by-Step Installation */}
      <InstallSteps />

      {/* 4-Layer Architecture */}
      <section id="features" className="mx-auto mt-24 max-w-6xl px-5">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#00ff66]">
            Under the Hood
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
            Engineered for every layer of Spotify
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-zinc-400">
            Unlike hosts-file blockers that break playback, Freelify patches
            both native binaries and the Chromium UI cleanly.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LAYERS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="glass-card glass-card-hover rounded-2xl p-6"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00ff66]/30 bg-[#00ff66]/10 text-[#00ff66]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Interactive Command Builder */}
      <CommandBuilder />

      {/* FAQ */}
      <FaqSection />
    </div>
  );
}
