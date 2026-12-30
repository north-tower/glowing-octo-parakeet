import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  canShowPosPromoCard,
  markPosPromoCardDismissed,
} from "./pos-promo-card";

const mem: Record<string, string> = {};

describe("pos promo dismiss", () => {
  beforeEach(() => {
    for (const k of Object.keys(mem)) delete mem[k];
    Object.defineProperty(globalThis, "window", {
      value: globalThis,
      configurable: true,
    });
    Object.defineProperty(globalThis, "localStorage", {
      value: {
        getItem: (key: string) => mem[key] ?? null,
        setItem: (key: string, value: string) => {
          mem[key] = value;
        },
        clear: () => {
          for (const k of Object.keys(mem)) delete mem[k];
        },
      },
      configurable: true,
    });
  });

  afterEach(() => {
    for (const k of Object.keys(mem)) delete mem[k];
  });

  it("shows when never dismissed", () => {
    expect(canShowPosPromoCard()).toBe(true);
  });

  it("hides right after dismiss", () => {
    markPosPromoCardDismissed();
    expect(canShowPosPromoCard()).toBe(false);
  });
});
