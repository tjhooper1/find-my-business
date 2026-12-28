"use client";

import Link from "next/link";
import { useState } from "react";

/** Retaking erases the saved answers, so ask first. */
export function RetakeQuiz({ onErase }: { onErase: () => void }) {
  const [confirming, setConfirming] = useState(false);

  if (!confirming) {
    return (
      <button type="button" onClick={() => setConfirming(true)} className="text-sm text-muted underline hover:text-ink">
        Retake the quiz
      </button>
    );
  }

  return (
    <div role="group" aria-labelledby="retake-prompt">
      <p id="retake-prompt" className="font-medium">
        Start over? This erases your current answers and results.
      </p>
      <div className="mt-3 flex flex-wrap gap-3 text-sm font-semibold">
        <button
          type="button"
          autoFocus
          onClick={() => setConfirming(false)}
          className="rounded-full border border-line px-4 py-2 hover:bg-surface"
        >
          Keep my results
        </button>
        <Link href="/quiz" onClick={onErase} className="rounded-full bg-brand-strong px-4 py-2 text-brand-ink hover:opacity-90">
          Erase and retake
        </Link>
      </div>
    </div>
  );
}
