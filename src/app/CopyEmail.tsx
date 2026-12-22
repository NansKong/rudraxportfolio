"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "fallback">("idle");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("fallback");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus("idle"), 2400);
  }

  const copied = status === "copied";
  const label =
    status === "copied"
      ? "COPIED TO CLIPBOARD"
      : status === "fallback"
        ? "COPY MANUALLY"
        : "";

  return (
    <button
      type="button"
      className="copy-stamp"
      data-copied={copied}
      onClick={copy}
      aria-label={copied ? "Email copied" : `Copy email address ${email}`}
    >
      <span translate="no">{email}</span>
      <span className="copy-badge" aria-hidden="true">
        {copied ? <Check /> : <Copy />}
      </span>
      <span
        className="copy-toast"
        role="status"
        aria-live="polite"
        data-visible={Boolean(label)}
      >
        {label}
      </span>
    </button>
  );
}
