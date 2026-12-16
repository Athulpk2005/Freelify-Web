"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";

const FAQS = [
  {
    q: "How does Freelify block all Spotify ads?",
    a: "Freelify patches both layers of the Spotify desktop client: it strips ad-slot logic and receiver endpoints in Spotify.dll / Spotify.exe (via verified x64/ARM64 machine-code and byte-pattern patches) and disables client-side ad flags, sponsored playlists, and upsell modals inside xpui.spa.",
  },
  {
    q: "Does it work with the Microsoft Store version of Spotify?",
    a: "No. The Microsoft Store (UWP) edition is sandboxed and cannot be patched. Freelify automatically detects it and offers to uninstall it and install the official desktop build instead.",
  },
  {
    q: "Can I uninstall Freelify cleanly?",
    a: "Yes. Before patching, Freelify creates .bak backups of chrome_elf.dll, Spotify.dll, Spotify.exe, and Apps/xpui.spa. Running Uninstall.bat restores all original files cleanly.",
  },
  {
    q: "Can I use Freelify with Spicetify?",
    a: "Yes. Install Freelify first on a clean Spotify desktop installation, and apply Spicetify afterward.",
  },
  {
    q: "Why does Windows Defender or antivirus sometimes flag PowerShell patchers?",
    a: "Heuristic scanners often flag scripts that download and patch PE binaries. Freelify is 100% open-source PowerShell and JSON—you can inspect every line of run.ps1 and patches.json on GitHub.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto mt-24 max-w-4xl px-5">
      <div className="text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#00ff66]/30 bg-[#00ff66]/10 px-3 py-1 text-xs font-semibold text-[#00ff66]">
          <HelpCircle className="h-3.5 w-3.5" />
          FAQ
        </div>
        <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Frequently Asked Questions
        </h2>
      </div>

      <div className="mt-8 space-y-3">
        {FAQS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.q}
              className="glass-card overflow-hidden rounded-2xl transition-colors"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span className="text-sm font-semibold text-white sm:text-base">
                  {item.q}
                </span>
                <motion.span
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="shrink-0 text-zinc-400"
                >
                  <ChevronDown className="h-4 w-4" />
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="border-t border-white/5 px-5 py-4 text-sm leading-relaxed text-zinc-400">
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
