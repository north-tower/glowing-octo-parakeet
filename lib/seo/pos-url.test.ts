import { afterEach, describe, expect, it, vi } from "vitest";
import { posAppUrl, posPageUrl, posWhatsAppDemoHref } from "./pos-url";

describe("pos URLs", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("returns empty when unset", () => {
    vi.stubEnv("NEXT_PUBLIC_POS_URL", "");
    expect(posAppUrl()).toBe("");
    expect(posPageUrl("/retail")).toBe("");
  });

  it("strips trailing slashes and joins marketing paths", () => {
    vi.stubEnv("NEXT_PUBLIC_POS_URL", "https://pos.nakuruhub.co.ke/");
    expect(posAppUrl()).toBe("https://pos.nakuruhub.co.ke");
    expect(posPageUrl("/retail")).toBe("https://pos.nakuruhub.co.ke/retail");
  });

  it("builds a WhatsApp demo link from a Kenyan mobile", () => {
    vi.stubEnv("NEXT_PUBLIC_POS_WHATSAPP", "0712345678");
    expect(posWhatsAppDemoHref("/pos")).toBe(
      "https://wa.me/254712345678?text=" +
        encodeURIComponent("Hi, I want a NakuruHub POS demo (/pos)"),
    );
  });

  it("hides WhatsApp when the number is missing", () => {
    vi.stubEnv("NEXT_PUBLIC_POS_WHATSAPP", "");
    expect(posWhatsAppDemoHref()).toBe("");
  });
});
