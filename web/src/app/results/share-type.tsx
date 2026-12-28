"use client";

import { useState } from "react";
import type { Archetype } from "find-my-business-engine";
import { SITE_NAME, SITE_URL } from "@/lib/site";

/**
 * Shares the public founder-type page. Quiz answers and matches are never part
 * of the link. Only rendered after hydration, so reading `navigator` is safe.
 */
export function ShareType({ type }: { type: Archetype }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const url = `${SITE_URL}/types/${type.id}`;
  const canShare = typeof navigator.share === "function";

  async function share() {
    try {
      await navigator.share({
        title: `${type.name} | ${SITE_NAME}`,
        text: `My founder type is ${type.name} ${type.emoji} Which one are you?`,
        url,
      });
    } catch {
      // Closing the share sheet rejects too. Copy link is right there as a fallback.
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  const primary = "rounded-full bg-brand-strong px-5 py-2.5 font-semibold text-brand-ink hover:opacity-90";
  const secondary = "rounded-full border border-ink/30 px-5 py-2.5 font-semibold hover:border-ink";

  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-center gap-3">
        {canShare && (
          <button type="button" onClick={share} className={primary}>
            Share my type
          </button>
        )}
        <button type="button" onClick={copy} className={canShare ? secondary : primary}>
          {status === "copied" ? "Link copied ✓" : canShare ? "Copy link" : "Copy link to share my type"}
        </button>
      </div>
      <p role="status" className="mt-2 text-sm text-muted">
        {status === "copied" && "Link copied. Send it to a friend and compare types."}
        {status === "failed" && (
          <>
            Couldn&apos;t copy automatically. Here&apos;s the link: <span className="select-all break-all">{url}</span>
          </>
        )}
        {status === "idle" && "Only your founder type is shared, never your answers."}
      </p>
    </div>
  );
}
