"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ClipboardPaste, Play, Terminal } from "lucide-react";

const STEPS = [
  {
    num: "01",
    icon: Terminal,
    title: "Open PowerShell",
    desc: "Press Win + X and choose Terminal or PowerShell (or press Win, type PowerShell, and hit Enter).",
    hint: "Win + X → Terminal",
  },
  {
    num: "02",
    icon: ClipboardPaste,
    title: "Copy & Paste Command",
    desc: "Click Copy PowerShell above (or customize flags in the Builder), right-click in PowerShell to paste, and press Enter.",
    hint: "Right-click → Enter",
  },
  {
    num: "03",
    icon: CheckCircle2,
    title: "Confirm Prompts",
    desc: "Answer Y / N to optional prompts like hiding podcasts, blocking Spotify updates, or removing MS Store Spotify.",
    hint: "Y / N prompts",
  },
  {
    num: "04",
    icon: Play,
    title: "Launch Spotify Ad-Free",
    desc: "Wait for installation completed, then open Spotify. Original files stay backed up as .bak for Uninstall.bat.",
    hint: "Ready to listen",
  },
];

export function InstallSteps() {
  return (
    <section id="steps" className="mx-auto mt-20 max-w-6xl px-5">
      <div className="text-center">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#00ff66]">
          Quick Start
        </span>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Install in 4 simple steps
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-zinc-400">
          Takes less than a minute on Windows 7–11 with PowerShell 5.1+.
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step, idx) => {
          const Icon = step.icon;
          return (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="glass-card glass-card-hover flex flex-col justify-between rounded-2xl p-5"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#00ff66]/30 bg-[#00ff66]/10 text-[#00ff66]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="font-mono text-xs font-bold text-[#00ff66]/70">
                    STEP {step.num}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                  {step.desc}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-white/5">
                <code className="font-mono text-[11px] text-zinc-300">
                  {step.hint}
                </code>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
