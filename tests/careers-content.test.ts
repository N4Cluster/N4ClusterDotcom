import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { floorToCents, formatUsd, growthPartner, partnerPay, PARTNER_MONTHS, PARTNER_SHARE } from "@/content/careers/growth-partner";

const BANNED = /\b(hire|hiring|salary|wage|benefits|manager|shift|full-time|employee|employment)\b/i;
const allCopy = JSON.stringify(growthPartner);

describe("Growth Partner pay figures", () => {
  it("are 75% for 6 months, rounded down", () => {
    expect(PARTNER_SHARE).toBe(0.75);
    expect(PARTNER_MONTHS).toBe(6);
    expect(floorToCents(0.75 * 1.98)).toBe(1.48);
    expect(partnerPay).toEqual({ perOrder: "$1.48" });
    expect(formatUsd(74)).toBe("$74");
  });
  it("never shows the rounded-up per-order figure", () => {
    expect(allCopy).not.toContain("$1.49");
  });
  it("states the share as a percentage of what the restaurant pays", () => {
    expect(growthPartner.footnote).toContain("75% of the fees the restaurant actually pays");
  });
  it("uses contractor language only, and names no launch city", () => {
    expect(allCopy).not.toMatch(BANNED);
    expect(allCopy).not.toMatch(/franklin/i);
    expect(allCopy).not.toMatch(/could earn|up to \$/i);
    expect(growthPartner.meta).toEqual(["Independent contractor", "Commission only", "No cap", "Open to anyone in the US"]);
  });
  it("computes figures from the pricing constants, not literals", () => {
    const src = readFileSync("content/careers/growth-partner.ts", "utf8");
    expect(src).toContain('from "@/content/site/pricing"');
  });

  it("share caption matches the pay terms", () => {
    expect(growthPartner.shareCaption).toBe(
      "of the fees each restaurant you sign generates for N4Cluster, for its first 6 months."
    );
    expect(growthPartner.shareCaption).not.toContain("pays N4Cluster");
  });
});
