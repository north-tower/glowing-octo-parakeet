"use client";

import {
  useCallback,
  useEffect,
  useState,
  type RefCallback,
  type RefObject,
} from "react";

const ROOT = () => document.documentElement;

function measureAndSet(el: HTMLElement) {
  const h = el.getBoundingClientRect().height;
  ROOT().style.setProperty("--sticky-bar-h", `${h}px`);
}

function resetStickyBar() {
  ROOT().style.setProperty("--sticky-bar-h", "0px");
}

/**
 * Observes a fixed action bar and publishes its height as `--sticky-bar-h` on
 * `:root`. Returns a callback ref — attach it to the bar so measurement runs
 * when the bar mounts (e.g. after async product load).
 */
export function useStickyBar<T extends HTMLElement = HTMLElement>(
  ref?: RefObject<T | null>,
): RefCallback<T> {
  const [node, setNode] = useState<T | null>(null);

  const setRef = useCallback<RefCallback<T>>(
    (el) => {
      if (ref) ref.current = el;
      setNode(el);
    },
    [ref],
  );

  useEffect(() => {
    if (!node) {
      ROOT().removeAttribute("data-sticky-bar");
      resetStickyBar();
      return () => {
        ROOT().removeAttribute("data-sticky-bar");
        resetStickyBar();
      };
    }

    const mq = window.matchMedia("(max-width: 1023px)");
    const apply = () => {
      if (!mq.matches) {
        ROOT().removeAttribute("data-sticky-bar");
        resetStickyBar();
        return;
      }
      ROOT().setAttribute("data-sticky-bar", "1");
      measureAndSet(node);
    };
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(node);
    window.addEventListener("resize", apply);
    mq.addEventListener("change", apply);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", apply);
      mq.removeEventListener("change", apply);
      ROOT().removeAttribute("data-sticky-bar");
      resetStickyBar();
    };
  }, [node]);

  return setRef;
}