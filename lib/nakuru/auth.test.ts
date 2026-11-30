import { describe, expect, it } from "vitest";
import { accessTokenUnexpired } from "@/lib/nakuru/auth";

function jwtWithExp(exp: number): string {
  const payload = Buffer.from(JSON.stringify({ sub: "u1", role: "customer", exp })).toString(
    "base64url",
  );
  return `eyJhbGciOiJub25lIn0.${payload}.sig`;
}

describe("accessTokenUnexpired", () => {
  it("is false for missing token", () => {
    expect(accessTokenUnexpired(null)).toBe(false);
  });

  it("is false when exp is missing", () => {
    const payload = Buffer.from(JSON.stringify({ sub: "u1", role: "customer" })).toString(
      "base64url",
    );
    expect(accessTokenUnexpired(`aaa.${payload}.sig`)).toBe(false);
  });

  it("is true when exp is more than 30s away", () => {
    const now = 1_700_000_000_000;
    const exp = Math.floor(now / 1000) + 120;
    expect(accessTokenUnexpired(jwtWithExp(exp), now)).toBe(true);
  });

  it("is false within the 30s skew window", () => {
    const now = 1_700_000_000_000;
    const exp = Math.floor(now / 1000) + 10;
    expect(accessTokenUnexpired(jwtWithExp(exp), now)).toBe(false);
  });
});
