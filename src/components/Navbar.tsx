"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Archive, Coffee, Github, Menu, X } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/#steps", label: "How to Install" },
  { href: "/#features", label: "Features" },
  { href: "/#builder", label: "Builder" },
  { href: "/versions", label: "Versions" },
  { href: "/#faq", label: "FAQ" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="sticky top-0 z-50 border-b border-white/10 bg-[#050807]/85 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
        <Link href="/" className="group flex items-center gap-3">
          <img
            src="/assets/logo-icon.png"
            alt="Freelify Icon"
            className="h-9 w-9 rounded-xl border border-[#00ff66]/30 object-cover shadow-[0_0_20px_-4px_rgba(0,255,102,0.5)] transition-transform duration-300 group-hover:scale-105"
          />
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold tracking-tight text-white">
              Freelify
            </span>
            <span className="rounded-full border border-[#00ff66]/30 bg-[#00ff66]/10 px-2 py-0.5 text-[11px] font-semibold text-[#00ff66]">
              v1.0.0
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((item) => {
            const isActive =
              item.href === "/versions"
                ? pathname === "/versions"
                : item.href === "/" && pathname === "/";
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-white/10 text-[#00ff66]"
                    : "text-zinc-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/versions"
            className="hidden items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold text-zinc-200 transition hover:border-[#00ff66]/40 hover:text-[#00ff66] sm:inline-flex md:hidden"
          >
            <Archive className="h-3.5 w-3.5" />
            Versions
          </Link>
          <a
            href="https://buymeacoffee.com/athulpk"
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-1.5 rounded-xl border border-amber-400/30 bg-amber-400/10 px-3.5 py-2 text-xs font-semibold text-amber-300 transition hover:border-amber-400/60 hover:bg-amber-400/20 sm:inline-flex"
          >
            <Coffee className="h-3.5 w-3.5" />
            Buy me a coffee
          </a>
          <a
            href="https://github.com/Athulpk2005/Freelify"
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-xl bg-gradient-to-r from-[#1db954] to-[#00ff66] px-4 py-2 text-xs font-bold text-[#041209] shadow-[0_0_24px_-4px_rgba(0,255,102,0.6)] transition hover:brightness-110 sm:inline-flex"
          >
            <Github className="h-3.5 w-3.5" />
            GitHub
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-200 transition hover:border-[#00ff66]/40 hover:text-[#00ff66] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="overflow-hidden border-t border-white/10 bg-[#050807]/95 md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4">
              {navLinks.map((item) => {
                const isActive =
                  item.href === "/versions"
                    ? pathname === "/versions"
                    : item.href === "/" && pathname === "/";
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-white/10 text-[#00ff66]"
                        : "text-zinc-300 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-white/10 pt-3">
                <a
                  href="https://buymeacoffee.com/athulpk"
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-amber-400/30 bg-amber-400/10 px-3 py-2.5 text-xs font-semibold text-amber-300 transition hover:border-amber-400/60"
                >
                  <Coffee className="h-3.5 w-3.5" />
                  Buy me a coffee
                </a>
                <a
                  href="https://github.com/Athulpk2005/Freelify"
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#1db954] to-[#00ff66] px-3 py-2.5 text-xs font-bold text-[#041209]"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
