"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en" className="dark">
      <body className="flex min-h-screen flex-col items-center justify-center bg-[#050807] px-5 text-center text-[#f3f7f4]">
        <h2 className="text-2xl font-bold text-white">Something went wrong</h2>
        <p className="mt-2 max-w-md text-sm text-zinc-400">
          {error?.message || "An unexpected error occurred."}
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="mt-6 rounded-xl bg-[#00ff66] px-5 py-2.5 text-sm font-bold text-[#041209] transition hover:brightness-110"
        >
          Try again
        </button>
      </body>
    </html>
  );
}
