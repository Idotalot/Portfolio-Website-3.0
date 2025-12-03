// /src/hooks/useScrollSpy.ts
import { useEffect, useRef, useState } from "react";

type MaybeHTMLElement = HTMLElement | null;

export function useScrollSpy(sectionIds: string[], offset = 0) {
  const [activeId, setActiveId] = useState<string>("");
  const visibilityMap = useRef<Record<string, number>>({}); // id -> intersectionRatio
  const ticking = useRef(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    if (sectionIds.length === 0) return;

    // Reset map
    visibilityMap.current = {};
    // Cleanup previous observer
    if (observerRef.current) {
      observerRef.current.disconnect();
      observerRef.current = null;
    }

    // IntersectionObserver callback updates visibilityMap
    const ioCallback: IntersectionObserverCallback = (entries) => {
      let changed = false;
      entries.forEach((entry) => {
        const id = entry.target.id;
        const ratio = entry.intersectionRatio ?? (entry.isIntersecting ? 1 : 0);
        if (visibilityMap.current[id] !== ratio) {
          visibilityMap.current[id] = ratio;
          changed = true;
        }
      });

      if (changed) {
        // pick the section with the highest ratio (most visible)
        const best = Object.entries(visibilityMap.current)
          .sort((a, b) => b[1] - a[1])[0];
        if (best && best[1] > 0) {
          const bestId = best[0];
          setActiveId((prev) => (prev === bestId ? prev : bestId));
        } else {
          // no section visible according to IO: fallback to scroll center check
          requestAnimationFrame(() => {
            updateByViewportCenter();
          });
        }
      }
    };

    // Observe sections
    const io = new IntersectionObserver(ioCallback, {
      root: null,
      rootMargin: `-${offset}px 0px -60% 0px`, // tweak activation window
      threshold: [0, 0.01, 0.25, 0.5, 0.75, 1],
    });
    observerRef.current = io;

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        visibilityMap.current[id] = 0;
        io.observe(el);
      }
    });

    // Fallback: check which section contains viewport center
    const updateByViewportCenter = () => {
      const centerY = window.innerHeight / 2;
      let winnerId = "";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= centerY && rect.bottom >= centerY) {
          winnerId = id;
          break;
        }
      }
      if (winnerId) setActiveId(winnerId);
    };

    // Debounced scroll handler for fallback cases (very small sections / fast scroll)
    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      window.requestAnimationFrame(() => {
        // If IO already has a clear winner, do nothing.
        const visibleEntries = Object.values(visibilityMap.current).some((v) => v > 0.001);
        if (!visibleEntries) {
          updateByViewportCenter();
        }
        ticking.current = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    // Initial run
    updateByViewportCenter();

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      observerRef.current = null;
    };
  }, [sectionIds.join("|"), offset]); // re-run if ids change or offset

  return activeId;
}
