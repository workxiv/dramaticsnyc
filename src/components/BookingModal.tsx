"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import {
  ArrowLeft,
  CalendarCheck,
  ChevronRight,
  LocateFixed,
  Phone,
} from "lucide-react";
import { BOOKING_URL, LOCATIONS } from "@/lib/content";

/**
 * "How would you like to book?" popup.
 *
 * Every booking button on the site is still a plain link to /book, so it
 * works without JavaScript and for crawlers. This component listens for
 * clicks on those links and opens the popup instead:
 *
 *   1. Choose: call a salon, or book online.
 *   2. Pick a salon. The list can be sorted by distance, either from the
 *      visitor's location (asked only when they tap "Near me") or from a
 *      ZIP code they type. Nothing about their location leaves the browser.
 *
 * A link can skip step 1 with data-book-mode="call" | "online", or opt out
 * of the popup entirely with data-book-bypass.
 */

type Mode = "call" | "online";
type Step = "choose" | Mode;
type Origin =
  | { source: "geo"; lat: number; lng: number }
  | { source: "zip"; zip: string; lat: number; lng: number };

const STORE_KEY = "dnyc:near";
const ZIP_DATA_URL = "/data/zip-centroids.json";

/** Straight-line distance in miles (haversine). */
function milesBetween(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number }
) {
  const rad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * 3958.8 * Math.asin(Math.sqrt(h));
}

function formatMiles(miles: number) {
  if (miles < 0.1) return "under 0.1 mi";
  if (miles < 10) return `${miles.toFixed(1)} mi`;
  return `${Math.round(miles).toLocaleString("en-US")} mi`;
}

/**
 * Rough walking time: streets add about 30% to the straight line on the
 * Manhattan grid, at 20 minutes a mile. Only shown for an exact location
 * and short trips, where it is a fair estimate.
 */
function walkLabel(miles: number) {
  if (miles > 2) return null;
  const minutes = Math.max(1, Math.round(miles * 1.3 * 20));
  return `about ${minutes} min walk`;
}

function readStoredOrigin(): Origin | null {
  try {
    const raw = window.sessionStorage.getItem(STORE_KEY);
    if (!raw) return null;
    const o = JSON.parse(raw);
    if (typeof o?.lat !== "number" || typeof o?.lng !== "number") return null;
    if (o.source === "zip" && typeof o.zip === "string") {
      return { source: "zip", zip: o.zip, lat: o.lat, lng: o.lng };
    }
    if (o.source === "geo") return { source: "geo", lat: o.lat, lng: o.lng };
  } catch {
    /* private mode or blocked storage: just don't remember it */
  }
  return null;
}

function storeOrigin(origin: Origin | null) {
  try {
    if (origin) window.sessionStorage.setItem(STORE_KEY, JSON.stringify(origin));
    else window.sessionStorage.removeItem(STORE_KEY);
  } catch {
    /* ignore */
  }
}

let zipTable: Promise<Record<string, [number, number]>> | null = null;
function loadZipTable() {
  if (!zipTable) {
    zipTable = fetch(ZIP_DATA_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`zip data ${res.status}`);
        return res.json();
      })
      .catch((err) => {
        zipTable = null; // let the next attempt retry
        throw err;
      });
  }
  return zipTable;
}

export default function BookingModal() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>("choose");
  const [origin, setOrigin] = useState<Origin | null>(null);
  const [zip, setZip] = useState("");
  const [busy, setBusy] = useState<"geo" | "zip" | null>(null);
  const [note, setNote] = useState<string | null>(null);

  const titleId = useId();
  const panelRef = useRef<HTMLDivElement | null>(null);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const close = useCallback(() => setOpen(false), []);

  const goTo = useCallback((next: Step) => {
    setStep(next);
    setNote(null);
    bodyRef.current?.scrollTo({ top: 0 });
    panelRef.current?.focus();
  }, []);

  // Open on any click on a link to the booking page.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.(
        "a[href]"
      ) as HTMLAnchorElement | null;
      if (!link || link.target === "_blank") return;
      if (link.hasAttribute("data-book-bypass")) return;
      let url: URL;
      try {
        url = new URL(link.href, window.location.href);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;
      if (url.pathname.replace(/\/$/, "") !== BOOKING_URL) return;

      e.preventDefault();
      const mode = link.dataset.bookMode;
      const stored = readStoredOrigin();
      returnFocus.current = link;
      setOrigin(stored);
      setZip(stored?.source === "zip" ? stored.zip : "");
      setNote(null);
      setBusy(null);
      setStep(mode === "call" || mode === "online" ? mode : "choose");
      setOpen(true);
    };
    // Capture phase, so this runs before Next's <Link> starts a navigation.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  // While open: lock page scroll, close on Escape, keep Tab inside the popup.
  useEffect(() => {
    if (!open) return;
    // Lock the page behind the popup. The lock has to go on <html>: it sets
    // overflow-x in globals.css, so the browser ignores overflow on <body>
    // when deciding whether the page itself can scroll.
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    const prevPadding = document.body.style.paddingRight;
    const scrollbar = window.innerWidth - root.clientWidth;
    root.style.overflow = "hidden";
    // Keep the layout from jumping sideways when a visible scrollbar goes away.
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
    panelRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const items = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled])'
        )
      );
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || active === panelRef.current)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPadding;
      window.removeEventListener("keydown", onKey);
      returnFocus.current?.focus?.({ preventScroll: true });
    };
  }, [open, close]);

  const applyOrigin = (next: Origin | null) => {
    setOrigin(next);
    storeOrigin(next);
    bodyRef.current?.scrollTo({ top: 0 });
  };

  const locateMe = () => {
    if (!("geolocation" in navigator)) {
      setNote("Location isn't available in this browser. Enter your ZIP code instead.");
      return;
    }
    setBusy("geo");
    setNote(null);
    const failed = "We couldn't get your location. Enter your ZIP code instead.";
    // Some in-app browsers (Instagram, Facebook) never answer a location
    // request at all, so stop waiting after a while and point to the ZIP box.
    let gaveUp = false;
    const giveUp = window.setTimeout(() => {
      gaveUp = true;
      setBusy(null);
      setNote(failed);
    }, 15000);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        window.clearTimeout(giveUp);
        setBusy(null);
        setZip("");
        setNote(null);
        // ~100 m precision is plenty for sorting, and it's all we keep.
        applyOrigin({
          source: "geo",
          lat: Math.round(pos.coords.latitude * 1000) / 1000,
          lng: Math.round(pos.coords.longitude * 1000) / 1000,
        });
      },
      () => {
        window.clearTimeout(giveUp);
        if (gaveUp) return;
        setBusy(null);
        setNote(failed);
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
    );
  };

  const lookUpZip = async (value: string) => {
    if (!/^\d{5}$/.test(value)) {
      setNote("Enter a 5-digit ZIP code.");
      return;
    }
    setBusy("zip");
    setNote(null);
    try {
      const table = await loadZipTable();
      const hit = table[value];
      if (!hit) {
        applyOrigin(null);
        setNote(`We couldn't place ${value} near NYC, so all five salons are listed.`);
        return;
      }
      applyOrigin({ source: "zip", zip: value, lat: hit[0], lng: hit[1] });
    } catch {
      setNote("We couldn't look that up just now. All five salons are listed.");
    } finally {
      setBusy(null);
    }
  };

  const onZipChange = (raw: string) => {
    const digits = raw.replace(/\D/g, "").slice(0, 5);
    setZip(digits);
    if (digits.length === 5 && digits !== zip) void lookUpZip(digits);
  };

  const clearOrigin = () => {
    setZip("");
    setNote(null);
    applyOrigin(null);
  };

  const rows = useMemo(() => {
    const list = LOCATIONS.map((loc) => ({
      loc,
      miles: origin ? milesBetween(origin, loc.geo) : null,
    }));
    if (origin) list.sort((a, b) => (a.miles ?? 0) - (b.miles ?? 0));
    return list;
  }, [origin]);

  const mode: Mode | null = step === "choose" ? null : step;

  const sortLine =
    note ??
    (origin
      ? origin.source === "geo"
        ? "Closest to you first. Times are estimates."
        : `Closest to ${origin.zip} first. Distances are approximate.`
      : "Find your nearest salon.");

  return (
    // reducedMotion="user": visitors who turn off motion get a plain fade
    <MotionConfig reducedMotion="user">
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            key="booking-backdrop"
            type="button"
            aria-label="Close booking options"
            tabIndex={-1}
            onClick={close}
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            className="fixed inset-0 z-[90] cursor-default bg-ink/55"
          />
          <div
            key="booking-frame"
            className="pointer-events-none fixed inset-0 z-[95] flex items-end justify-center sm:items-center sm:p-6"
          >
            <motion.div
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              tabIndex={-1}
              data-lenis-prevent
              initial={{ y: 48, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              // quick exit, so the page is usable again right after closing
              exit={{ y: 48, opacity: 0, transition: { duration: 0.2, ease: "easeIn" } }}
              transition={{ type: "spring", stiffness: 340, damping: 34 }}
              className="pointer-events-auto flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-[1.75rem] bg-paper shadow-2xl outline-none sm:max-w-lg sm:rounded-[1.75rem]"
            >
              {/* Header */}
              <div className="flex items-center gap-3 border-b border-ink/10 px-5 py-4 sm:px-6">
                {mode && (
                  <button
                    type="button"
                    onClick={() => goTo("choose")}
                    aria-label="Back to booking options"
                    className="-ml-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/15 transition-colors hover:bg-cream"
                  >
                    <ArrowLeft size={18} aria-hidden />
                  </button>
                )}
                <div className="min-w-0 flex-1">
                  <h2
                    id={titleId}
                    className="font-display text-xl font-semibold leading-tight sm:text-2xl"
                  >
                    {mode === "call"
                      ? "Call to book"
                      : mode === "online"
                        ? "Book online"
                        : "How would you like to book?"}
                  </h2>
                  {mode && (
                    <p className="mt-0.5 text-sm text-ink-mute">Choose your salon</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/15 text-lg transition-colors hover:bg-cream"
                >
                  ✕
                </button>
              </div>

              {/* Body */}
              <div
                ref={bodyRef}
                data-lenis-prevent
                className="flex-1 overflow-y-auto overscroll-contain px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4 sm:px-6 sm:pb-6"
              >
                {!mode ? (
                  <div className="space-y-3">
                    <button
                      type="button"
                      onClick={() => goTo("call")}
                      className="group flex w-full items-center gap-4 rounded-[1.25rem] border border-ink/10 bg-cream p-4 text-left transition-colors hover:border-ink/30"
                    >
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sage">
                        <Phone size={20} aria-hidden />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-display text-lg font-semibold leading-tight">
                          Call to book
                        </span>
                        <span className="mt-0.5 block text-sm text-ink-soft">
                          Talk to the front desk at your salon.
                        </span>
                      </span>
                      <ChevronRight
                        size={18}
                        aria-hidden
                        className="shrink-0 text-ink-mute transition-transform group-hover:translate-x-0.5"
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => goTo("online")}
                      className="group flex w-full items-center gap-4 rounded-[1.25rem] border border-ink/10 bg-cream p-4 text-left transition-colors hover:border-ink/30"
                    >
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-pink">
                        <CalendarCheck size={20} aria-hidden />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-display text-lg font-semibold leading-tight">
                          Book online
                        </span>
                        <span className="mt-0.5 block text-sm text-ink-soft">
                          Pick your service and time, any hour.
                        </span>
                      </span>
                      <ChevronRight
                        size={18}
                        aria-hidden
                        className="shrink-0 text-ink-mute transition-transform group-hover:translate-x-0.5"
                      />
                    </button>
                  </div>
                ) : (
                  <>
                    {/* Sort by distance: small, optional, never required */}
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={locateMe}
                        disabled={busy !== null}
                        className="inline-flex h-10 items-center gap-1.5 rounded-full border border-ink/15 px-3.5 text-sm font-semibold transition-colors hover:bg-cream disabled:opacity-60"
                      >
                        <LocateFixed size={15} aria-hidden />
                        {busy === "geo" ? "Locating…" : "Near me"}
                      </button>
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          void lookUpZip(zip);
                        }}
                      >
                        <label className="sr-only" htmlFor={`${titleId}-zip`}>
                          ZIP code
                        </label>
                        <input
                          id={`${titleId}-zip`}
                          value={zip}
                          onChange={(e) => onZipChange(e.target.value)}
                          inputMode="numeric"
                          autoComplete="postal-code"
                          enterKeyHint="search"
                          placeholder="ZIP code"
                          maxLength={5}
                          className="h-10 w-24 rounded-full border border-ink/15 bg-paper px-4 text-base placeholder:text-ink-mute focus:border-ink focus:outline-none"
                        />
                      </form>
                      {origin && (
                        <button
                          type="button"
                          onClick={clearOrigin}
                          className="inline-flex min-h-10 items-center px-2 text-xs font-semibold text-ink-mute underline underline-offset-2 hover:text-ink"
                        >
                          Clear
                        </button>
                      )}
                    </div>
                    <p aria-live="polite" className="mt-2 text-xs text-ink-mute">
                      {busy === "zip" ? "Looking that up…" : sortLine}
                    </p>

                    <ul className="mt-4 space-y-2.5">
                      {rows.map(({ loc, miles }, i) => {
                        const walk =
                          miles !== null && origin?.source === "geo"
                            ? walkLabel(miles)
                            : null;
                        const distance =
                          miles === null
                            ? null
                            : `${origin?.source === "zip" ? "~" : ""}${formatMiles(miles)}${walk ? `, ${walk}` : ""}`;
                        return (
                          <motion.li key={loc.id} layout="position">
                            <a
                              href={mode === "call" ? `tel:${loc.tel}` : loc.bookingUrl}
                              {...(mode === "online"
                                ? { target: "_blank", rel: "noopener noreferrer" }
                                : {})}
                              aria-label={
                                mode === "call"
                                  ? `Call the ${loc.street} salon at ${loc.phone}`
                                  : `Book online at the ${loc.street} salon`
                              }
                              className="flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-[1.25rem] border border-ink/10 bg-cream p-4 transition-colors hover:border-ink/30"
                            >
                              <span className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-1">
                                <span className="font-display text-lg font-semibold leading-tight">
                                  {loc.street}
                                </span>
                                {origin && i === 0 && (
                                  <span className="rounded-full bg-sage px-2 py-0.5 text-[0.62rem] font-bold uppercase tracking-[0.1em]">
                                    Closest
                                  </span>
                                )}
                              </span>
                              <span className="btn-flow shrink-0 gap-1.5 px-4 py-2.5 text-sm">
                                {mode === "call" ? (
                                  <>
                                    <Phone size={14} aria-hidden />
                                    {/* Phones dial on tap; larger screens show the number to read */}
                                    <span className="sm:hidden">Call</span>
                                    <span className="hidden sm:inline">{loc.phone}</span>
                                  </>
                                ) : (
                                  "Book"
                                )}
                              </span>
                              <span className="w-full text-sm text-ink-soft">
                                {loc.neighborhood}
                                {distance && (
                                  <span className="font-semibold text-ink">
                                    {" · "}
                                    {distance}
                                  </span>
                                )}
                              </span>
                              {mode === "call" && (
                                <span className="w-full text-xs text-ink-mute">
                                  <span className="sm:hidden">{loc.phone} · </span>
                                  {loc.hours.join(" · ")}
                                </span>
                              )}
                            </a>
                          </motion.li>
                        );
                      })}
                    </ul>

                    <p className="mt-2 text-center text-sm text-ink-soft">
                      {mode === "call" ? "Rather not call? " : "Rather talk to someone? "}
                      <button
                        type="button"
                        onClick={() => goTo(mode === "call" ? "online" : "call")}
                        className="inline-flex min-h-10 items-center px-1 font-semibold text-ink underline underline-offset-2 hover:text-coral"
                      >
                        {mode === "call" ? "Book online" : "Call to book"}
                      </button>
                    </p>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
    </MotionConfig>
  );
}
