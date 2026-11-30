import { describe, expect, it } from "vitest";
import { assistantLoadMode } from "./assistant-load-mode";

describe("assistantLoadMode", () => {
  it("keeps the assistant eager on marketplace browse", () => {
    expect(assistantLoadMode("/app")).toBe("eager");
    expect(assistantLoadMode("/app?tab=cart")).toBe("eager");
  });

  it("defers the assistant engine on listing detail", () => {
    expect(assistantLoadMode("/app/p/abc")).toBe("lazy");
    expect(assistantLoadMode("/app/p/11111111-1111-4111-8111-111111111111")).toBe(
      "lazy",
    );
  });
});
