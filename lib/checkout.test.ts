import { test } from "node:test";
import assert from "node:assert/strict";
import { safeCheckoutUrl } from "./checkout.ts";

test("empty link means not ready yet", () => {
  assert.equal(safeCheckoutUrl("", "lynk"), null);
  assert.equal(safeCheckoutUrl("   ", "polar"), null);
});

test("accepts https links on the store's domain", () => {
  assert.equal(safeCheckoutUrl("https://lynk.id/desserie/abc", "lynk"), "https://lynk.id/desserie/abc");
  assert.equal(safeCheckoutUrl("https://buy.polar.sh/polar_cl_123", "polar"), "https://buy.polar.sh/polar_cl_123");
});

test("rejects anything else", () => {
  for (const [url, store] of [
    ["http://lynk.id/desserie", "lynk"],
    ["https://evil-lynk.id/x", "lynk"],
    ["https://lynk.id.evil.com/x", "lynk"],
    ["https://polar.sh@evil.com/x", "polar"],
    ["javascript:alert(1)", "polar"],
    ["https://polar.sh/x", "lynk"],
    ["not a url", "lynk"],
  ] as const) {
    assert.throws(() => safeCheckoutUrl(url, store), url);
  }
});
