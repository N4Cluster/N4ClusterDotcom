import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { smsPrograms, smsSharedItems } from "@/content/legal/sms";
import {
  formatRestaurantSmsProgram,
  restaurantSmsAnchor,
  restaurantSmsHeading,
  restaurantSmsIntro,
  restaurantSmsItems,
  restaurantSmsProgramListIntro,
  restaurantSmsPrograms,
} from "@/content/legal/sms-restaurant-programs";

const read = (path: string) => readFileSync(path, "utf8");
const hasWord = (text: string, word: string) =>
  new RegExp(`\\b${word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(text);

/** The sentence carriers look for, identical to the restaurant-program checkbox disclosure (bff sms-tenant-v2-2026-12). */
const NO_SHARING =
  "Mobile information will not be shared with third parties or affiliates for marketing or promotional purposes.";

// The restaurant-program checkbox (bff consent sms-tenant-v2-2026-12) links its
// "SMS Terms" to /terms#sms-restaurant-programs, and the restaurant's 10DLC
// campaign registers that URL, so the anchor and wording are pinned here.
describe("Restaurant SMS programs section of /terms", () => {
  it("has a stable anchor and heading", () => {
    expect(restaurantSmsAnchor).toBe("sms-restaurant-programs");
    expect(restaurantSmsHeading).toBe("Restaurant SMS programs");
  });

  it("says the restaurant runs the program and N4Cluster sends on its behalf", () => {
    expect(restaurantSmsIntro).toBe(
      "Some restaurants that use N4Cluster for online ordering run their own SMS marketing program. N4Cluster sends the texts on the restaurant's behalf as its technology provider. The restaurant is the sender named in each message.",
    );
  });

  it("lists the current programs from data", () => {
    expect(restaurantSmsProgramListIntro).toBe("Current programs:");
    expect(restaurantSmsPrograms.map(formatRestaurantSmsProgram)).toEqual([
      "Pasta and Pita Grill (Pulaski Gyro Kitchen LLC), Columbia, Tennessee",
    ]);
  });

  it("carries every required term, with the exact wording", () => {
    expect(restaurantSmsItems).toEqual([
      "How to join: check the optional box at checkout or in your account on the restaurant's online ordering site. The box is never pre-checked.",
      "What you'll receive: recurring automated marketing texts from that restaurant: offers, new menu items, and reminders about orders you didn't finish (only if you reply Y to confirm).",
      "Frequency: Up to 10 msgs/month.",
      "Msg & data rates may apply.",
      "To stop: reply STOP (or UNSUBSCRIBE, CANCEL, END, QUIT) at any time. You'll receive one confirmation and no further texts from that restaurant's program.",
      "For help: reply HELP, contact the restaurant, or email contact@n4cluster.com.",
      "Consent is not a condition of purchase.",
      "Carriers are not liable for delayed or undelivered messages.",
      NO_SHARING,
    ]);
  });

  it("states the carrier liability line only because the Deals section does", () => {
    expect(smsSharedItems).toContain("Carriers are not liable for delayed or undelivered messages.");
  });

  it("uses none of the other programs' words", () => {
    const visible = [
      restaurantSmsHeading,
      restaurantSmsIntro,
      restaurantSmsProgramListIntro,
      ...restaurantSmsPrograms.map(formatRestaurantSmsProgram),
      ...restaurantSmsItems,
    ].join("\n");
    for (const word of ["Deals", "order updates", "order notifications", "verification", "code", "2FA", "transactional"]) {
      expect(hasWord(visible, word), word).toBe(false);
    }
  });

  it("is rendered by the Terms page after the SMS Terms, under its own anchor", () => {
    const page = read("app/terms/page.tsx");
    const order = [
      "id={smsAnchor}",
      "smsPrograms.map",
      "id={restaurantSmsAnchor}",
      "{restaurantSmsHeading}",
      "{restaurantSmsIntro}",
      "{restaurantSmsProgramListIntro}",
      "restaurantSmsPrograms.map",
      "restaurantSmsItems.map",
      "<h2>Changes to These Terms</h2>",
    ].map((marker) => page.indexOf(marker));
    expect(order.every((i) => i > -1)).toBe(true);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
    expect(page).toMatch(/restaurantSmsItems\.map\([\s\S]*<LinkedText text=\{item\} \/>/);
  });

  it("leaves the N4Cluster Deals section as it was", () => {
    expect(smsPrograms.map((p) => p.anchor)).toEqual(["sms-orders", "sms-verification", "sms-deals"]);
  });
});
