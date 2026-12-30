import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const css = readFileSync(path.resolve(__dirname, "../../app/globals.css"), "utf8");

function token(name: string): string {
  const match = css.match(new RegExp(`--${name}:\\s*([^;]+);`));
  if (!match) throw new Error(`Missing token --${name}`);
  return match[1]!.trim();
}

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi! + 0.05) / (lo! + 0.05);
}

describe("design tokens", () => {
  it("uses the brand colours", () => {
    expect(token("color-primary")).toBe("#0d5c58");
    expect(token("color-accent")).toBe("#e8506d");
  });

  for (const fg of ["primary", "ink", "muted", "success", "error"]) {
    for (const bg of ["surface", "background"]) {
      it(`${fg} text reaches 4.5:1 on ${bg}`, () => {
        expect(
          contrast(token(`color-${fg}`), token(`color-${bg}`)),
        ).toBeGreaterThanOrEqual(4.5);
      });
    }
  }

  it("keeps the accent at 3:1 on surface for icons", () => {
    expect(
      contrast(token("color-accent"), token("color-surface")),
    ).toBeGreaterThanOrEqual(3);
  });

  it("defines the type, spacing and radius scales", () => {
    for (const px of [12, 14, 16, 20, 24, 32, 40]) {
      expect(token(`text-${px}`)).toBe(`${px / 16}rem`);
    }
    for (const px of [4, 8, 12, 16, 24, 32, 48]) {
      expect(token(`space-${px}`)).toBe(`${px}px`);
    }
    expect(token("radius-control")).toBe("8px");
    expect(token("radius-card")).toBe("12px");
  });
});
