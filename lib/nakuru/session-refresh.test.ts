import { afterEach, describe, expect, it, vi } from "vitest";
import { hasRefreshHint } from "@/lib/nakuru/session-refresh";

describe("hasRefreshHint", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("is false when document is missing", () => {
    expect(hasRefreshHint()).toBe(false);
  });

  it("is false with no cookies", () => {
    vi.stubGlobal("document", { cookie: "" });
    expect(hasRefreshHint()).toBe(false);
  });

  it("is true when nh_rt is present", () => {
    vi.stubGlobal("document", { cookie: "other=1; nh_rt=1" });
    expect(hasRefreshHint()).toBe(true);
  });
});
