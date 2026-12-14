"use client";
import { useState } from "react";

// A prompt the reader copies with one tap. With more than one item, chips pick
// the version; the box and the Copy button stay in the same place. Every
// version is in the static HTML (the others are `hidden`), so the first one
// reads without JS and search engines see them all.

export interface PromptItem {
  label: string;
  text: string;
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Older in-app browsers (Instagram's included) can refuse the async API.
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }
}

// `long`: a prompt of many screens scrolls inside the box, so the page stays short.
export default function PromptBox({ items, hint, long }: { items: PromptItem[]; hint?: string; long?: boolean }) {
  const [active, setActive] = useState(0);
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const many = items.length > 1;

  const copy = async () => {
    const ok = await copyText(items[active].text);
    setState(ok ? "copied" : "failed");
    window.setTimeout(() => setState("idle"), 2200);
  };

  return (
    <section className="prompt-box" aria-label="Prompt to copy">
      {many && (
        <div className="prompt-chips" role="group" aria-label="Pick the kind of work">
          {items.map((it, i) => (
            <button key={it.label} type="button" className="chip" aria-pressed={i === active}
              onClick={() => { setActive(i); setState("idle"); }}>
              {it.label}
            </button>
          ))}
        </div>
      )}
      <div className="prompt-panel">
        <div className="prompt-head">
          <span className="prompt-tag">Prompt{many ? ` · ${items[active].label}` : ""}</span>
          <button type="button" className="prompt-copy" data-state={state} onClick={copy}>
            {state === "copied" ? "Copied" : state === "failed" ? "Select and copy" : "Copy"}
          </button>
        </div>
        {items.map((it, i) => (
          <pre key={it.label} className={long ? "prompt-text prompt-long" : "prompt-text"} hidden={i !== active}
            tabIndex={long ? 0 : undefined}>{it.text}</pre>
        ))}
        <span className="sr-only" role="status" aria-live="polite">
          {state === "copied" ? "Prompt copied" : ""}
        </span>
      </div>
      {hint && <p className="prompt-hint">{hint}</p>}
    </section>
  );
}
