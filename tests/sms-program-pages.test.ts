import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  dealsOptInSteps,
  dealsPage,
  dealsPageForbidden,
  dealsSampleNote,
  dealsSamples,
  dealsScreenshotAlt,
  orderSampleNote,
  orderSamples,
  otpOptInSteps,
  otpSampleNote,
  otpSamples,
  sms2faDisclosure,
  smsDealsCheckboxLabel,
  smsDealsDisclosure,
  smsOrderDisclosure,
} from "@/content/legal/sms-page";
import { siteConfig } from "@/content/site/settings";
import { dealsScreenshots } from "@/components/sms/DealsScreenshots";
import { smsFooterLinks } from "@/lib/sms-footer-links";

const read = (path: string) => readFileSync(path, "utf8");
/** Page source without comments and import lines: what can reach the rendered page. */
const rendered = (path: string) =>
  read(path)
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/^\s*\/\/.*$/gm, "")
    .replace(/^import[\s\S]*?;$/gm, "");
const hasWord = (text: string, word: string) =>
  new RegExp(`\\b${word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(text);

/**
 * The carrier-required no-sharing sentence (Telnyx ticket 940750, TS-9): in the checkout wording
 * (bff consent v2, sms-v2-2026-12), in the Deals checkbox disclosure (bff sms-deals-v4-2026-12) and
 * as its own line in the Privacy section of /sms/deals.
 */
const NO_SHARING =
  "Mobile information will not be shared with third parties or affiliates for marketing or promotional purposes.";

describe("/sms/deals (Deals Marketing campaign, TCR C1DB2ES)", () => {
  const page = rendered("app/sms/deals/page.tsx");
  const visible = [
    page,
    dealsPage.title,
    dealsPage.whoSends,
    dealsPage.whatYouGet,
    dealsPage.terms,
    dealsPage.noSharing,
    dealsPage.privacy,
    ...dealsOptInSteps,
    smsDealsCheckboxLabel,
    smsDealsDisclosure,
    dealsSampleNote,
    ...dealsSamples.flatMap((s) => [s.event, s.body]),
    dealsScreenshotAlt,
  ].join("\n");

  it("has the spec's wording, in order", () => {
    expect(dealsPage.title).toBe("N4Cluster Deals — Marketing Text Messages");
    expect(dealsPage.whoSends).toBe(
      "N4Cluster Deals is the marketing text program of N4Cluster Inc (n4cluster.com). N4Cluster sends every message. Restaurants do not send these texts and never receive your SMS consent.",
    );
    expect(dealsPage.whatYouGet).toBe(
      "Recurring automated marketing texts: offers, new menu items and reminders to reorder, only about restaurants you have ordered from on N4Cluster.",
    );
    expect(dealsPage.terms).toBe(
      "Message frequency varies. Message and data rates may apply. Reply HELP for help or email contact@n4cluster.com. Reply STOP to opt out at any time. Consent is not a condition of purchase.",
    );
    expect(dealsPage.privacy).toBe(
      "Mobile numbers and SMS opt-in data are never sold or shared with third parties for marketing or promotional purposes.",
    );
    const order = [
      "{dealsPage.title}",
      "{dealsPage.whoSends}",
      "{dealsPage.whatYouGet}",
      "dealsOptInSteps.map",
      "<DealsScreenshots />",
      "{smsDealsCheckboxLabel}",
      "smsDealsDisclosureParts.map",
      "{dealsPage.terms}",
      "dealsSamples.map",
      "{dealsPage.noSharing}",
      "{dealsPage.privacy}",
      'href="/terms#sms-deals"',
      'href="/privacy"',
      "{legalName}, {street}",
    ].map((marker) => page.indexOf(marker));
    expect(order.every((i) => i > -1)).toBe(true);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
  });

  it("shows the carrier-required no-sharing sentence as its own line in the Privacy section", () => {
    expect(dealsPage.noSharing).toBe(NO_SHARING);
    expect(page).toContain("<p>{dealsPage.noSharing}</p>");
    const privacy = page.indexOf("<h2>Privacy</h2>");
    expect(privacy).toBeGreaterThan(-1);
    expect(page.indexOf("{dealsPage.noSharing}")).toBeGreaterThan(privacy);
  });

  it("shows the no-sharing sentence in the checkbox disclosure, before the links (bff sms-deals-v4-2026-12)", () => {
    expect(smsDealsDisclosure).toContain(`Reply HELP for help, STOP to opt out. ${NO_SHARING} See Program details`);
    expect(smsDealsDisclosure.split(NO_SHARING)).toHaveLength(2);
  });

  it("lists the four marketing samples and nothing else", () => {
    expect(page).not.toContain("dealsReplies");
    expect(dealsSamples).toHaveLength(4);
    for (const { body } of dealsSamples) {
      expect(body.startsWith("N4Cluster Deals: ")).toBe(true);
      expect(body).toContain("https://www.n4cluster.com/r/ppg");
      expect(body.endsWith(" Reply STOP to opt out.")).toBe(true);
    }
  });

  it("uses none of the other programs' words or links", () => {
    for (const word of dealsPageForbidden) expect(hasWord(visible, word), word).toBe(false);
    expect(page).not.toMatch(/\/sms\/(orders|verification)/);
    expect(page).not.toMatch(/smsOrderDisclosure|orderSamples|sms2fa|otpSamples|otpOptInSteps/);
    expect(page).not.toContain('href="/sms"');
  });

  it("ends with the company's legal name, address, email and phone", () => {
    expect(siteConfig.company).toEqual({
      legalName: "N4Cluster Inc",
      street: "2001 Cumberland Valley Dr, Franklin, TN 37064",
    });
    expect(page).toContain("{email}");
    expect(page).toContain("{phone}");
  });
});

describe("/sms/orders and /sms/verification", () => {
  it("shows the checkout wording with the no-sharing sentence after the purchase-condition sentence", () => {
    expect(smsOrderDisclosure.endsWith(`Consent is not a condition of purchase. ${NO_SHARING}`)).toBe(true);
  });

  it("covers order texts only", () => {
    const page = rendered("app/sms/orders/page.tsx");
    // The no-sharing sentence names marketing only to rule it out, so it is left out of the word check.
    const disclosure = smsOrderDisclosure.replace(NO_SHARING, "");
    const visible = [page, disclosure, orderSampleNote, ...orderSamples.map((s) => s.body)].join("\n");
    for (const word of ["marketing", "Deals", "verification", "code", "promotional"]) {
      expect(hasWord(visible, word), word).toBe(false);
    }
    expect(page).toContain('href="/terms#sms-orders"');
    expect(page).not.toMatch(/\/sms\/(deals|verification)/);
  });

  it("covers verification codes only, with the 2FA wording unchanged", () => {
    const page = rendered("app/sms/verification/page.tsx");
    const visible = [page, sms2faDisclosure, otpSampleNote, ...otpOptInSteps, ...otpSamples.map((s) => s.body)].join("\n");
    for (const word of ["marketing", "Deals", "offers", "order"]) {
      expect(hasWord(visible, word), word).toBe(false);
    }
    expect(page).toContain("sms2faDisclosureParts.map");
    expect(page).not.toMatch(/\/sms\/(deals|orders)/);
  });
});

describe("Deals screenshots", () => {
  it("exist as PNGs at least 1.5x a 400px card, and the <Image> size is the file's real size", () => {
    expect(dealsScreenshots.map((s) => s.src)).toEqual(["/sms/deals-checkout.png", "/sms/deals-account.png"]);
    for (const s of dealsScreenshots) {
      const buf = readFileSync(`public${s.src}`);
      expect(buf.subarray(1, 4).toString()).toBe("PNG");
      expect(buf.readUInt32BE(16)).toBe(s.width);
      expect(buf.readUInt32BE(20)).toBe(s.height);
      expect(s.width).toBeGreaterThanOrEqual(600);
    }
  });

  it("caption each crop with where the checkbox appears", () => {
    expect(dealsScreenshots.map((s) => s.caption)).toEqual(["At checkout", "In account settings"]);
    expect(read("components/sms/DealsScreenshots.tsx")).toContain("<figcaption");
  });
});

describe("brand identity in the site footer", () => {
  it("shows the legal name and street address on every page", () => {
    const footer = read("components/layout/SiteFooter.tsx");
    expect(footer).toContain("{legalName} · {street}");
  });
});

describe("site footer on the per-campaign pages", () => {
  it("links only that program's Terms section, and never the combined /sms page", () => {
    for (const [path, anchor] of [
      ["/sms/deals", "sms-deals"],
      ["/sms/orders", "sms-orders"],
      ["/sms/verification", "sms-verification"],
      ["/sms/deals/", "sms-deals"],
    ]) {
      expect(smsFooterLinks(path), path).toEqual([{ label: "SMS Terms", href: `/terms#${anchor}` }]);
    }
  });

  it("keeps both SMS links everywhere else", () => {
    for (const path of ["/", "/sms", "/terms", "/privacy", null]) {
      expect(smsFooterLinks(path).map((l) => l.href), String(path)).toEqual(["/terms#sms", "/sms"]);
    }
  });
});
