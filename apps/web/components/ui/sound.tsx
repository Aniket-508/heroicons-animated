import { play, setEnabled, setTheme, setVolume } from "@anaarsonist/ruido";
import type { BuiltinCue, PlayOptions } from "@anaarsonist/ruido";
import { plastic } from "@anaarsonist/ruido/themes/plastic";
import { useEffect, useId, useRef, useSyncExternalStore } from "react";

import { cn } from "@/lib/utils";

const STORAGE_KEY = "kobra-sound-muted";
const VOLUME_KEY = "kobra-sound-volume";
const DEFAULT_VOLUME = 1;

// The material ruido.ana.sh plays by default; the package's own is `glass`.
setTheme(plastic);

const CUES = [
  "tap",
  "type",
  "select",
  "toggle",
  "open",
  "close",
  "success",
  "warning",
  "error",
  "notify",
] as const satisfies BuiltinCue[];

type SoundName = (typeof CUES)[number];

/** A ruido cue and how to play it. `pitch` is in semitones. */
type Cue = { sound: SoundName } & Pick<PlayOptions, "emphasis" | "pitch">;

const isSoundName = (name: string): name is SoundName =>
  (CUES as readonly string[]).includes(name);

function playCue({ sound, ...options }: Cue) {
  play(sound, options);
}

/** Pressing a slider. Compared by identity to tell a grab from other presses. */
const SLIDER_GRAB: Cue = { sound: "select", emphasis: "subtle" };

/** How far a slider's ticks climb from its minimum to its maximum. */
const SLIDER_SEMITONES = 9;

const TOGGLE_SLOTS = new Set([
  "switch",
  "checkbox",
  "toggle",
  "toggle-group-item",
  "radio-group-item",
  "context-menu-checkbox-item",
  "context-menu-radio-item",
  "dropdown-menu-checkbox-item",
  "dropdown-menu-radio-item",
  "menubar-checkbox-item",
  "menubar-radio-item",
]);

const INTERACTIVE =
  '[data-slot], button, a[href], [role="button"], [role="option"], [role="menuitem"], input[type="checkbox"], input[type="radio"]';

const DISCLOSED =
  '[data-slot="accordion-content"], [data-slot="collapsible-content"], [data-slot="tabs-content"]';

const TEXT_ENTRY =
  'input:not([type="checkbox"]):not([type="radio"]):not([type="range"]), textarea, [contenteditable]';

function isOn(el: HTMLElement) {
  if (el instanceof HTMLInputElement) return el.checked;
  return (
    el.getAttribute("aria-checked") === "true" ||
    el.getAttribute("aria-pressed") === "true" ||
    el.dataset.checked !== undefined
  );
}

// oxlint-disable-next-line eslint/complexity -- one flat table of element kinds to cues
function classify(el: HTMLElement): Cue | null {
  const slot = el.dataset.slot ?? "";

  const named = el.dataset.sound;
  if (named && isSoundName(named)) return { sound: named };

  if (
    TOGGLE_SLOTS.has(slot) ||
    el.matches(
      'input[type="checkbox"], input[type="radio"], [aria-pressed], [role="menuitemcheckbox"], [role="menuitemradio"]'
    )
  ) {
    return { sound: "toggle", pitch: isOn(el) ? -2 : 0 };
  }

  if (el.dataset.variant === "destructive")
    return { sound: "tap", emphasis: "strong", pitch: -3 };
  if (slot.endsWith("-close")) return { sound: "close" };

  if (slot.endsWith("-clear") || slot.endsWith("-remove"))
    return { sound: "tap", emphasis: "subtle" };
  if (slot.endsWith("-trigger")) {
    const expanded = el.getAttribute("aria-expanded");
    if (expanded === null) return { sound: "select" };
    return { sound: expanded === "true" ? "close" : "open" };
  }
  if (
    slot.endsWith("-item") ||
    slot.endsWith("-link") ||
    slot.endsWith("-option")
  ) {
    return { sound: "select", pitch: rowPitch(el) };
  }
  if (slot === "slider-thumb" || slot === "slider-track") return SLIDER_GRAB;
  if (slot === "button" || el.matches('button, a[href], [role="button"]')) {
    const soft =
      el.dataset.variant === "ghost" || el.dataset.variant === "link";
    return { sound: "tap", emphasis: soft ? "subtle" : "normal" };
  }
  return null;
}

function rowPitch(el: HTMLElement) {
  const siblings = el.parentElement?.children;
  if (!siblings) return 0;
  return Math.min([...siblings].indexOf(el), 7) * 0.55;
}

function soundFor(target: Element, keyed = false): Cue | null {
  if (target.closest(".command-overlay")) {
    const pointed = keyed ? target.getAttribute("aria-activedescendant") : null;
    const row = pointed
      ? document.querySelector(`#${pointed}`)
      : target.closest(".command-option");
    if (!row) return null;
    return {
      sound: "select",
      emphasis: row.querySelector(".command-option-more") ? "subtle" : "strong",
    };
  }

  const labeled = target.closest("label")?.control ?? target;

  if (labeled.closest(TEXT_ENTRY)) return null;

  let el = labeled.closest<HTMLElement>(INTERACTIVE);
  while (el) {
    if (el.matches(DISCLOSED)) return null;

    if (el.dataset.sound === "none") return null;

    if (el.matches(':disabled, [aria-disabled="true"], [data-disabled]')) {
      return { sound: "tap", emphasis: "subtle", pitch: -7 };
    }
    const cue = classify(el);
    if (cue) return cue;
    el = el.parentElement?.closest<HTMLElement>(INTERACTIVE) ?? null;
  }
  return null;
}

function span(min: number, max: number, value: number) {
  return max === min
    ? 0
    : Math.min(1, Math.max(0, (value - min) / (max - min)));
}

function sliderRange(el: HTMLElement) {
  if (el instanceof HTMLInputElement) {
    return {
      min: Number(el.min || 0),
      max: Number(el.max || 100),
      step: Math.abs(Number(el.step)) || 1,
    };
  }
  const read = (name: string, fallback: number) => {
    const value = Number(el.getAttribute(name));
    return Number.isFinite(value) ? value : fallback;
  };
  return {
    min: read("aria-valuemin", 0),
    max: read("aria-valuemax", 100),
    step: 1,
  };
}

function SoundEffectListener() {
  const muted = useSoundMuted();
  const volume = useSoundVolume();

  useEffect(() => setVolume(volume), [volume]);

  const wasMuted = useRef(muted);
  useEffect(() => {
    const cameBack = wasMuted.current && !muted;
    wasMuted.current = muted;
    setEnabled(!muted);
    if (cameBack) playCue({ sound: "toggle" });
  }, [muted]);

  useEffect(() => {
    const TICK_GAP_MS = 28;
    const TICK_LAG_MS = 60;
    const DRAG_SLOP_PX = 3;

    let grab: { x: number; y: number; dragged: boolean } | null = null;
    let nextTickAt = 0;
    const queued = new Set<ReturnType<typeof setTimeout>>();

    const stopTicking = () => {
      for (const timer of queued) clearTimeout(timer);
      queued.clear();
      nextTickAt = 0;
    };

    const tick = (position: number, now: number) => {
      if (nextTickAt - now > TICK_LAG_MS) return false;
      const wait = nextTickAt - now;
      nextTickAt += TICK_GAP_MS;
      const cue: Cue = {
        sound: "select",
        emphasis: "subtle",
        pitch: position * SLIDER_SEMITONES,
      };
      if (wait <= 0) {
        playCue(cue);
        return true;
      }
      const timer = setTimeout(() => {
        queued.delete(timer);
        playCue(cue);
      }, wait);
      queued.add(timer);
      return true;
    };

    const ratchet = (el: HTMLElement, from: number, to: number) => {
      const { min, max, step } = sliderRange(el);
      const crossed = Math.round(Math.abs(to - from) / step);
      if (!Number.isFinite(crossed) || crossed < 1) return;

      const now = performance.now();
      nextTickAt = Math.max(nextTickAt, now);
      const direction = Math.sign(to - from);

      for (let i = 1; i <= crossed; i += 1) {
        const value = from + direction * step * i;
        if (!tick(span(min, max, value), now)) break;
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.button !== 0 || !(event.target instanceof Element)) return;

      if (event.target.closest("[inert]")) return;
      const cue = soundFor(event.target);
      if (!cue) return;
      if (cue === SLIDER_GRAB)
        grab = { x: event.clientX, y: event.clientY, dragged: false };
      playCue(cue);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      if (event.repeat || !(event.target instanceof Element)) return;
      const typing = event.target.matches(TEXT_ENTRY);

      const driving =
        event.key === "Enter" && event.target.closest(".command-overlay");
      if (typing && !driving) return;
      const cue = soundFor(event.target, true);
      if (cue) playCue(cue);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!grab || grab.dragged) return;
      if (
        Math.hypot(event.clientX - grab.x, event.clientY - grab.y) >
        DRAG_SLOP_PX
      )
        grab.dragged = true;
    };

    const onPointerUp = () => {
      if (grab) stopTicking();
      grab = null;
    };

    const onContextMenu = () => playCue({ sound: "open" });

    const onInput = (event: Event) => {
      if (!event.isTrusted) return;
      const el = event.target;
      if (
        !(el instanceof HTMLInputElement) ||
        !el.closest('[data-slot="input-otp"]')
      )
        return;
      const deleting =
        (event as InputEvent).inputType?.startsWith("delete") ?? false;
      playCue({
        sound: "type",
        pitch: el.value.length * 0.45 - (deleting ? 2.6 : 0),
      });
    };

    const observer = new MutationObserver((records) => {
      let slid = false;

      for (const record of records) {
        const el = record.target;
        if (!(el instanceof HTMLElement)) continue;

        if (el.closest("[inert]")) continue;
        const value = el.getAttribute(record.attributeName ?? "");

        const entered =
          value !== null && value !== "false" && value !== record.oldValue;

        switch (record.attributeName) {
          case "aria-valuenow": {
            if (slid || !el.matches('input[type="range"], [role="slider"]'))
              break;

            if (value === null || record.oldValue === null) break;

            if (grab && !grab.dragged) break;
            slid = true;
            if (grab) {
              ratchet(el, Number(record.oldValue), Number(value));
              break;
            }
            const { min, max } = sliderRange(el);
            const now = performance.now();
            nextTickAt = Math.max(nextTickAt, now);
            tick(span(min, max, Number(value)), now);
            break;
          }
          case "data-success": {
            if (entered) playCue({ sound: "success" });
            break;
          }
          case "aria-invalid":
          case "data-error": {
            if (entered) playCue({ sound: "error" });
            break;
          }
          default: {
            break;
          }
        }
      }
    });

    observer.observe(document.body, {
      subtree: true,
      attributes: true,
      attributeOldValue: true,
      attributeFilter: [
        "aria-valuenow",
        "aria-invalid",
        "data-success",
        "data-error",
      ],
    });

    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("pointermove", onPointerMove, true);
    document.addEventListener("pointerup", onPointerUp, true);
    document.addEventListener("pointercancel", onPointerUp, true);
    document.addEventListener("keydown", onKeyDown, true);
    document.addEventListener("contextmenu", onContextMenu, true);
    document.addEventListener("input", onInput, true);
    return () => {
      observer.disconnect();
      stopTicking();
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("pointermove", onPointerMove, true);
      document.removeEventListener("pointerup", onPointerUp, true);
      document.removeEventListener("pointercancel", onPointerUp, true);
      document.removeEventListener("keydown", onKeyDown, true);
      document.removeEventListener("contextmenu", onContextMenu, true);
      document.removeEventListener("input", onInput, true);
    };
  }, []);

  return null;
}

const listeners = new Set<() => void>();

function subscribeMuted(onChange: () => void) {
  listeners.add(onChange);
  window.addEventListener("storage", onChange);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onChange);
  };
}

function notify() {
  for (const onChange of listeners) onChange();
}

export function setSoundMuted(muted: boolean) {
  localStorage.setItem(STORAGE_KEY, muted ? "1" : "0");
  notify();
}

export function useSoundMuted() {
  return useSyncExternalStore(
    subscribeMuted,
    () => localStorage.getItem(STORAGE_KEY) === "1",
    () => false
  );
}

export function setSoundVolume(volume: number) {
  localStorage.setItem(VOLUME_KEY, String(volume));
  notify();
}

export function useSoundVolume() {
  return useSyncExternalStore(
    subscribeMuted,
    () => {
      const stored = Number(localStorage.getItem(VOLUME_KEY));

      return Number.isFinite(stored) && stored > 0 && stored <= 1
        ? stored
        : DEFAULT_VOLUME;
    },
    () => DEFAULT_VOLUME
  );
}

export function SoundEffects({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SoundEffectListener />
      {children}
    </>
  );
}

const SPEAKER =
  "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z";
const WAVE_INNER = "M16 9a5 5 0 0 1 0 6";
const WAVE_OUTER = "M19.364 18.364a9 9 0 0 0 0-12.728";
const SLASH = "M2 2 22 22";

export function SoundToggle({
  className,
  onClick,
  ...props
}: React.ComponentProps<"button">) {
  const muted = useSoundMuted();
  const maskId = useId();

  return (
    <button
      type="button"
      aria-label={muted ? "Unmute interface sounds" : "Mute interface sounds"}
      aria-pressed={muted}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) setSoundMuted(!muted);
      }}

      data-sound="toggle"
      {...props}
      className={cn(
        "text-shell-fg-faint hover:bg-foreground/5 hover:text-shell-fg-muted focus-visible:ring-ring flex size-7 cursor-pointer items-center justify-center rounded transition-[transform,box-shadow] duration-100 ease-out outline-none focus-visible:ring-2 active:scale-[0.96] motion-reduce:transition-none",
        className
      )}
    >
      <svg
        data-muted={muted}
        viewBox="0 0 24 24"
        width={17}
        height={17}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <mask id={maskId}>
          <rect width="24" height="24" fill="white" />
          <path
            className="sound-slash"
            d={SLASH}
            pathLength={1}
            stroke="black"
            strokeWidth={4}
          />
        </mask>
        <g mask={`url(#${maskId})`}>
          <path className="sound-speaker" d={SPEAKER} />
          <path className="sound-wave sound-wave-inner" d={WAVE_INNER} />
          <path className="sound-wave sound-wave-outer" d={WAVE_OUTER} />
        </g>
        <path className="sound-slash" d={SLASH} pathLength={1} />
      </svg>
    </button>
  );
}
