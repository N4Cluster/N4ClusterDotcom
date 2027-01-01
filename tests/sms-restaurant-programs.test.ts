import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { smsPrograms } from "@/content/legal/sms";
import { restaurantSmsAnchor, restaurantSmsHeading, restaurantSmsIntro } from "@/content/legal/sms-restaurant-programs";
import { smsFooterLinks } from "@/lib/sms-footer-links";
import nextConfig from "../next.config";

const read = (path: string) => readFileSync(path, "utf8");

// A restaurant's opt-in, program page, terms and privacy live only on its own domain. N4Cluster
// keeps one generic paragraph, under the anchor that /privacy links to.
describe("Restaurant SMS programs section of /terms", () => {
  it("has a stable anchor and heading", () => {
    expect(restaurantSmsAnchor).toBe("sms-restaurant-programs");
    expect(restaurantSmsHeading).toBe("Restaurant SMS programs");
  });

  it("is exactly one generic paragraph", () => {
    expect(restaurantSmsIntro).toBe("Restaurants that run their own SMS programs publish their own terms.");
  });

  it("is rendered by the Terms page after the SMS Terms, as the only paragraph before Changes", () => {
    const page = read("app/terms/page.tsx");
    const start = page.indexOf("id={restaurantSmsAnchor}");
    const end = page.indexOf("<h2>Changes to These Terms</h2>");
    expect(start).toBeGreaterThan(page.indexOf("smsPrograms.map"));
    expect(end).toBeGreaterThan(start);
    const section = page.slice(start, end);
    expect(section).toContain("{restaurantSmsHeading}");
    expect(section.match(/<p>/g)).toHaveLength(1);
    expect(section).toContain("<p>{restaurantSmsIntro}</p>");
    expect(section).not.toContain("<ul>");
  });

  it("does not name any restaurant", () => {
    const page = read("app/terms/page.tsx");
    expect(page).not.toContain("Pasta and Pita Grill");
    expect(page).not.toContain("Pulaski");
    expect(restaurantSmsIntro).not.toMatch(/Pasta|Pulaski/);
  });

  it("leaves the N4Cluster Deals section as it was", () => {
    expect(smsPrograms.map((p) => p.anchor)).toEqual(["sms-orders", "sms-verification", "sms-deals"]);
  });

  it("redirects the old program page to the restaurant's own site", async () => {
    const redirects = await nextConfig.redirects!();
    expect(redirects).toContainEqual({
      source: "/sms/restaurant-programs/pasta-and-pita-grill",
      destination: "https://pastaandpitagrill.com/en/sms/program",
      permanent: true,
    });
    expect(redirects.some((r) => r.source.startsWith("/resources/"))).toBe(true);
  });

  it("no longer hosts or links per-restaurant program pages", () => {
    expect(smsFooterLinks("/sms/restaurant-programs/pasta-and-pita-grill")).toEqual(smsFooterLinks("/sms"));
    expect(read("lib/sms-footer-links.ts")).not.toContain("restaurant-programs");
  });
});
