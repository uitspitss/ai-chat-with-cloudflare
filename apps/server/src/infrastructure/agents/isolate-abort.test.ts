import { describe, expect, it } from "vitest";
import { isIsolateAbort } from "./isolate-abort";

describe("isIsolateAbort", () => {
  it.each([
    "Durable Object reset because its code was updated.",
    "The Durable Object's code has been updated, this version can no longer access storage. abort",
    // wrangler 4.176 以降の workerd は破棄後の切断をこの文言で返す
    "destroyed",
  ])("破棄に伴う切断として扱う: %s", (message) => {
    expect(isIsolateAbort(new Error(message))).toBe(true);
  });

  it.each(["Binding not found: ChatAgent", "Agent was destroyed by a bug in caller code"])(
    "それ以外は握り潰さない: %s",
    (message) => {
      expect(isIsolateAbort(new Error(message))).toBe(false);
    },
  );

  it("Error 以外は握り潰さない", () => {
    expect(isIsolateAbort("destroyed")).toBe(false);
  });
});
