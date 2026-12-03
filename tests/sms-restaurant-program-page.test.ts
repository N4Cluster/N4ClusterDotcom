import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { restaurantSmsAnchor, restaurantSmsPrograms } from "@/content/legal/sms-restaurant-programs";
import {
  restaurantCheckboxLabel,
  restaurantDisclosure,
  restaurantDisclosureParts,
  restaurantPageForbidden,
  restaurantPageText,
  restaurantProgramPages,
  restaurantProgramPath,
} from "@/content/legal/sms-restaurant-program-page";
import { smsFooterLinks } from "@/lib/sms-footer-links";

const read = (path: string) => readFileSync(path, "utf8");
/** Page source without comments and import lines: what can reach the rendered page. */
const rendered = (path: string) =>
  read(path)
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/^\s*\/\/.*$/gm, "")
    .replace(/^import[\s\S]*?;$/gm, "");

const NO_SHARING =
  "Mobile information will not be shared with third parties or affiliates for marketing or promotional purposes.";

describe("/sms/restaurant-programs/<slug> (a restaurant's own Marketing campaign)", () => {
  it("has one page per listed restaurant program, and every page's restaurant is listed in /terms", () => {
    expect(restaurantProgramPages.map((p) => p.slug)).toEqual(["pasta-and-pita-grill"]);
    for (const p of restaurantProgramPages) {
      expect(restaurantSmsPrograms.map((r) => r.name)).toContain(p.name);
    }
  });

  // Verbatim from the bff's sms-tenant-v2-2026-12 wording and the 10DLC registration packet's messageFlow.
  it("shows the checkbox wording the storefront shows and the campaign registers", () => {
    expect(restaurantCheckboxLabel("Pasta and Pita Grill")).toBe(
      "Text me offers from Pasta and Pita Grill, including reminders about unfinished orders.",
    );
    expect(restaurantDisclosure("Pasta and Pita Grill")).toBe(
      `By checking this box, you agree to receive recurring automated marketing text messages from Pasta and Pita Grill (sent by N4Cluster on its behalf) at the number provided, including reminders about orders you didn't finish (only if you reply Y to confirm). Up to 10 msgs/month. Msg & data rates may apply. Reply STOP to opt out, HELP for help. Consent is not a condition of purchase. ${NO_SHARING} See SMS Terms and Privacy Policy.`,
    );
  });

  it("links the disclosure to the Restaurant SMS programs terms and the Privacy Policy", () => {
    const links = restaurantDisclosureParts("Pasta and Pita Grill").filter((p) => p.type === "link");
    expect(links).toEqual([
      { type: "link", text: "SMS Terms", href: `/terms#${restaurantSmsAnchor}` },
      { type: "link", text: "Privacy Policy", href: "/privacy" },
    ]);
  });

  it("uses the registered samples, each naming the restaurant and saying how to stop", () => {
    const [page] = restaurantProgramPages;
    expect(page.samples.map((s) => s.body)).toEqual([
      "Pasta and Pita Grill: 15% off your next online order this weekend with code WEEKEND15. Order at https://pastaandpitagrill.com. Reply STOP to opt out.",
      "Pasta and Pita Grill: New on the menu, chicken shawarma bowls. Try one this week at https://pastaandpitagrill.com. Reply STOP to opt out.",
    ]);
  });

  it("covers marketing for this restaurant only", () => {
    const [page] = restaurantProgramPages;
    const program = restaurantSmsPrograms.find((r) => r.name === page.name)!;
    const text = restaurantPageText(page, program.legalName, program.location);
    const visible = [
      rendered("app/sms/restaurant-programs/[slug]/page.tsx"),
      ...Object.values(text).flat(),
      restaurantCheckboxLabel(page.name),
      restaurantDisclosure(page.name),
      ...page.samples.flatMap((s) => [s.event, s.body]),
    ].join("\n");
    for (const word of restaurantPageForbidden) {
      expect(visible.toLowerCase()).not.toContain(word.toLowerCase());
    }
    expect(visible).not.toMatch(/\/sms\/(deals|orders|verification)\b/);
    expect(text.noSharing).toBe(NO_SHARING);
    expect(text.whoSends).toContain("Pulaski Gyro Kitchen LLC");
    expect(text.terms).toContain("Up to 10 msgs/month.");
  });

  it("narrows the footer to the Restaurant SMS programs terms", () => {
    expect(smsFooterLinks(restaurantProgramPath("pasta-and-pita-grill"))).toEqual([
      { label: "SMS Terms", href: "/terms#sms-restaurant-programs" },
    ]);
    expect(smsFooterLinks("/sms/restaurant-programs/pasta-and-pita-grill/")).toEqual([
      { label: "SMS Terms", href: "/terms#sms-restaurant-programs" },
    ]);
  });

  it("shows the checkbox screenshot, which exists and names its source", () => {
    const [page] = restaurantProgramPages;
    expect(page.screenshots).toHaveLength(1);
    for (const s of page.screenshots) {
      const png = readFileSync(`public${s.src}`);
      expect(png.subarray(1, 4).toString()).toBe("PNG");
      expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([s.width, s.height]);
      expect(s.caption).toContain("test environment");
      for (const word of restaurantPageForbidden) {
        expect(s.caption.toLowerCase()).not.toContain(word.toLowerCase());
      }
    }
  });

  it("is in the sitemap", () => {
    expect(read("app/sitemap.ts")).toContain("restaurantProgramPath(p.slug)");
  });
});
