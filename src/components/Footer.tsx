import Link from "next/link";
import { Coffee, Github } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-white/10 bg-[#050807]/90 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <img
            src="/assets/logo-icon.png"
            alt="Freelify"
            className="h-8 w-8 rounded-lg border border-white/10 object-cover"
          />
          <div>
            <p className="text-sm font-semibold text-white">Freelify v1.0.0</p>
            <p className="text-xs text-zinc-500">
              Provided as an evaluation tool for the official Spotify desktop client. Use at your own risk.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-sm text-zinc-400">
          <Link href="/" className="transition hover:text-[#00ff66]">
            Home
          </Link>
          <Link href="/versions" className="transition hover:text-[#00ff66]">
            Versions Archive
          </Link>
          <a
            href="https://buymeacoffee.com/athulpk"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-amber-300 transition hover:text-amber-200"
          >
            <Coffee className="h-4 w-4" />
            Buy me a coffee
          </a>
          <a
            href="https://github.com/Athulpk2005/Freelify"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 transition hover:text-[#00ff66]"
          >
            <Github className="h-4 w-4" />
            Athulpk2005/Freelify
          </a>
        </div>
      </div>
    </footer>
  );
}
