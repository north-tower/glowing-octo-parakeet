import { describe, expect, it } from "vitest";
import { shouldLoadPublicComments } from "./public-comments-load";

describe("shouldLoadPublicComments", () => {
  const liveId = "11111111-1111-4111-8111-111111111111";

  it("loads when the section is visible even if auth is not ready", () => {
    expect(
      shouldLoadPublicComments({
        visible: true,
        liveId,
        authReady: false,
      }),
    ).toBe(true);
  });

  it("does not load until the section is in view", () => {
    expect(
      shouldLoadPublicComments({
        visible: false,
        liveId,
        authReady: true,
      }),
    ).toBe(false);
  });
});
