"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Archive,
  Check,
  Copy,
  Download,
  Loader2,
  Search,
  Terminal,
} from "lucide-react";

interface AssetInfo {
  url: string;
  size?: number;
}

interface VersionEntry {
  fullversion: string;
  win?: Record<string, AssetInfo>;
  mac?: Record<string, AssetInfo>;
}

type PlatformFilter = "all" | "win-x64" | "win-x86" | "win-arm64" | "mac";

interface FlatRow {
  version: string;
  fullversion: string;
  platformKey: Exclude<PlatformFilter, "all">;
  platformLabel: string;
  url: string;
  sizeMb: string;
}

const FILTERS: { id: PlatformFilter; label: string }[] = [
  { id: "all", label: "All Platforms" },
  { id: "win-x64", label: "Windows x64" },
  { id: "win-x86", label: "Windows x86" },
  { id: "win-arm64", label: "Windows ARM64" },
  { id: "mac", label: "macOS" },
];

const LOADER_SPOT_URL =
  "https://raw.githubusercontent.com/LoaderSpot/table/refs/heads/main/table/versions.json";

function formatSize(bytes?: number): string {
  if (!bytes || bytes <= 0) return "—";
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function VersionsPage() {
  const [manifest, setManifest] = useState<Record<string, VersionEntry>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<PlatformFilter>("all");
  const [copiedVersion, setCopiedVersion] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const [localRes, remoteRes] = await Promise.allSettled([
          fetch("/data/versions.json").then((r) => (r.ok ? r.json() : {})),
          fetch(LOADER_SPOT_URL).then((r) => (r.ok ? r.json() : {})),
        ]);

        const localData =
          localRes.status === "fulfilled" && localRes.value
            ? localRes.value
            : {};
        const remoteData =
          remoteRes.status === "fulfilled" && remoteRes.value
            ? remoteRes.value
            : {};

        const merged = { ...remoteData, ...localData };
        if (Object.keys(merged).length === 0) {
          throw new Error("Could not load Spotify versions manifest.");
        }
        if (!cancelled) setManifest(merged);
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Failed to load versions."
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const rows = useMemo<FlatRow[]>(() => {
    const out: FlatRow[] = [];
    for (const [ver, entry] of Object.entries(manifest)) {
      if (!entry?.fullversion) continue;
      if (entry.win) {
        for (const arch of ["x64", "x86", "arm64"] as const) {
          const asset = entry.win[arch];
          if (!asset?.url) continue;
          out.push({
            version: ver,
            fullversion: entry.fullversion,
            platformKey: `win-${arch}`,
            platformLabel: `Win ${arch.toUpperCase()}`,
            url: asset.url,
            sizeMb: formatSize(asset.size),
          });
        }
      }
      if (entry.mac) {
        for (const [arch, asset] of Object.entries(entry.mac)) {
          if (!asset?.url) continue;
          out.push({
            version: ver,
            fullversion: entry.fullversion,
            platformKey: "mac",
            platformLabel: `macOS ${arch}`,
            url: asset.url,
            sizeMb: formatSize(asset.size),
          });
        }
      }
    }
    return out;
  }, [manifest]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((r) => {
      if (filter !== "all" && r.platformKey !== filter) return false;
      if (
        q &&
        !r.version.toLowerCase().includes(q) &&
        !r.fullversion.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [rows, filter, query]);

  const copyInstallCmd = async (fullversion: string) => {
    const cmd = `iex "& { $(iwr -useb 'https://raw.githubusercontent.com/Athulpk2005/Freelify/refs/heads/main/run.ps1') } -v ${fullversion} -confirm_spoti_recomended_over -new_theme"`;
    await navigator.clipboard.writeText(cmd);
    setCopiedVersion(fullversion);
    setTimeout(() => setCopiedVersion(null), 1800);
  };

  return (
    <div className="mx-auto max-w-6xl px-5 pt-12 pb-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-[#00ff66]/30 bg-[#00ff66]/10 px-3 py-1 text-xs font-semibold text-[#00ff66]">
          <Archive className="h-3.5 w-3.5" />
          Spotify Desktop Archive
        </div>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Spotify Versions
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-zinc-400 sm:text-base">
          Browse official Spotify desktop installers by version and
          architecture, or copy a pinned Freelify command to install any build.
        </p>
      </motion.div>

      {/* Controls */}
      <div className="glass-card mt-8 flex flex-col gap-4 rounded-2xl p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search version (e.g. 1.3.14, 1.2.13, 1.2.53)..."
            className="w-full rounded-xl border border-white/10 bg-[#040705] py-2.5 pr-4 pl-10 text-sm text-white placeholder:text-zinc-500 focus:border-[#00ff66]/50 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`relative rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  active ? "text-[#041209]" : "text-zinc-400 hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="arch-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-[#1db954] to-[#00ff66]"
                  />
                )}
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results */}
      <div className="glass-card mt-6 overflow-hidden rounded-2xl">
        {loading ? (
          <div className="flex items-center justify-center gap-3 py-20 text-sm text-zinc-400">
            <Loader2 className="h-5 w-5 animate-spin text-[#00ff66]" />
            Loading Spotify versions manifest...
          </div>
        ) : error ? (
          <div className="py-16 text-center text-sm text-red-400">{error}</div>
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center text-sm text-zinc-400">
            No matching Spotify builds found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-white/10 bg-white/[0.02] text-xs uppercase tracking-wider text-zinc-400">
                <tr>
                  <th className="px-5 py-3.5">Version</th>
                  <th className="px-5 py-3.5">Full Build</th>
                  <th className="px-5 py-3.5">Platform</th>
                  <th className="px-5 py-3.5">Size</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filtered.slice(0, 150).map((row) => {
                  const isCopied = copiedVersion === row.fullversion;
                  return (
                    <tr
                      key={`${row.fullversion}-${row.platformLabel}`}
                      className="transition hover:bg-white/[0.03]"
                    >
                      <td className="px-5 py-3.5 font-semibold text-white">
                        {row.version}
                      </td>
                      <td className="px-5 py-3.5 font-mono text-xs text-zinc-400">
                        {row.fullversion}
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-zinc-200">
                          {row.platformLabel}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-xs text-zinc-400">
                        {row.sizeMb}
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => copyInstallCmd(row.fullversion)}
                            title="Copy Freelify PowerShell command for this version"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-[#00ff66]/40 hover:text-[#00ff66]"
                          >
                            {isCopied ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-[#00ff66]" />
                                Copied
                              </>
                            ) : (
                              <>
                                <Terminal className="h-3.5 w-3.5" />
                                Freelify Cmd
                              </>
                            )}
                          </button>
                          <a
                            href={row.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#00ff66]/15 px-3 py-1.5 text-xs font-semibold text-[#00ff66] transition hover:bg-[#00ff66]/25"
                          >
                            <Download className="h-3.5 w-3.5" />
                            Download
                          </a>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {filtered.length > 150 && (
              <div className="border-t border-white/10 px-5 py-3 text-center text-xs text-zinc-500">
                Showing first 150 of {filtered.length} builds — use search or
                platform filters to narrow results.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
