import { describe, expect, it } from "vitest";
import { bodyClassForPath } from "./body-class";

describe("bodyClassForPath", () => {
  it("uses marketplace chrome on app, auth, and staff", () => {
    expect(bodyClassForPath("/app")).toBe("app");
    expect(bodyClassForPath("/app/p/abc")).toBe("app");
    expect(bodyClassForPath("/auth/sign-in")).toBe("app");
    expect(bodyClassForPath("/staff")).toBe("app");
  });

  it("uses landing on marketing routes", () => {
    expect(bodyClassForPath("/")).toBe("landing");
    expect(bodyClassForPath("/pos")).toBe("landing");
    expect(bodyClassForPath("/nakuru/milimani")).toBe("landing");
    expect(bodyClassForPath(null)).toBe("landing");
  });
});
