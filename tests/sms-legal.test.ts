import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { smsFooterLinks } from "@/lib/sms-footer-links";
import {
  smsAnchor,
  smsPrivacyHeading,
  smsPrivacyIntro,
  smsPrivacyStatement,
  smsPrograms,
  smsSharedItems,
  smsTermsHeading,
  smsTermsIntro,
} from "@/content/legal/sms";

const read = (path: string) => readFileSync(path, "utf8");

// The Telnyx campaign forms (order notifications C7Q0BFG, verification codes
// C9LCZ0T, and the N4Cluster Deals marketing campaign) quote these strings. Carrier vetting rejects a campaign whose
// website wording drifts from the registration, so these tests pin the exact
// text rather than its gist.
describe("SMS terms wording", () => {
  it("is anchored at #sms so the campaigns can link /terms#sms", () => {
    expect(smsAnchor).toBe("sms");
    expect(smsTermsHeading).toBe("Text Messaging (SMS) Terms");
  });

  it("introduces all three N4Cluster programs and says restaurants publish their own terms", () => {
    expect(smsTermsIntro).toBe(
      'N4Cluster Inc ("N4Cluster") operates three text message programs of its own, each with its own opt-in. Order notifications and verification codes never include marketing. N4Cluster Deals is our marketing program and is sent only to diners who opt in to it separately. N4Cluster also sends marketing texts on behalf of participating restaurants that run their own programs. Restaurants that run their own SMS programs publish their own terms and privacy policy on their own websites.'
    );
    expect(smsTermsIntro).not.toMatch(/merchant/i);
    expect(smsPrograms.map((p) => p.title)).toEqual([
      "1. Order notifications",
      "2. Verification codes",
      "3. N4Cluster Deals",
    ]);
  });

  it("describes order notifications: who, how to join, what, how often", () => {
    expect(smsPrograms[0]).toEqual({
      title: "1. Order notifications",
      anchor: "sms-orders",
      items: [
        "Who: diners who order from a restaurant through an N4Cluster-powered storefront.",
        'How to join: check "Text me updates about this order from N4Cluster" at checkout. Consent is not a condition of purchase.',
        "What you'll receive: texts about that order only, including order confirmation, ready-for-pickup alerts, delivery status with tracking links, a final request to rate your order, and replies to your order support questions.",
        "Frequency: message frequency varies by order.",
      ],
    });
  });

  it("describes verification codes for storefront diners only", () => {
    // Merchant-dashboard SMS login is not built, so the program must not claim it.
    expect(smsPrograms[1]).toEqual({
      title: "2. Verification codes",
      anchor: "sms-verification",
      items: [
        "Program: N4Cluster Verification Codes.",
        "Who: diners using N4Cluster-powered storefronts.",
        'How to join: enter your mobile number and tap "Send code" when signing up, logging in, recovering your account, or changing your phone number.',
        "What you'll receive: a one-time passcode that expires in 10 minutes. No links, no marketing.",
        "Frequency: 1 message per request.",
        // True only while guest checkout needs no code; drop it if that changes.
        "Consent is not a condition of purchase.",
      ],
    });
    expect(JSON.stringify(smsPrograms)).not.toMatch(/merchant/i);
  });

  it("describes N4Cluster Deals: program, who, what, how often, consent", () => {
    expect(smsPrograms[2]).toEqual({
      title: "3. N4Cluster Deals",
      anchor: "sms-deals",
      items: [
        "Program: N4Cluster Deals, a marketing text program of N4Cluster Inc. Recurring automated marketing texts, sent by N4Cluster. Program details: https://www.n4cluster.com/sms/deals.",
        "Who: diners who check the optional N4Cluster Deals box at checkout or in account settings. The box is never pre-checked.",
        "What you'll receive: offers, new menu items and reminders to order again from restaurants you have ordered from on N4Cluster. Restaurants do not send these texts and never receive your SMS consent.",
        "Frequency: message frequency varies.",
        "Consent is not a condition of purchase.",
      ],
    });
  });

  it("keeps marketing out of order notifications and verification codes", () => {
    // "Never include marketing" covers programs 1 and 2 only; Deals is the marketing program.
    const nonMarketing = JSON.stringify(smsPrograms.slice(0, 2));
    expect(nonMarketing).not.toMatch(/marketing texts|offers|Deals/);
    expect(JSON.stringify(smsPrograms[2])).toContain("marketing texts");
  });

  it("carries rates, STOP, HELP, carrier and privacy terms for every program", () => {
    expect(smsSharedItems).toEqual([
      "Message and data rates may apply.",
      "To stop: reply STOP (or UNSUBSCRIBE, CANCEL, END, QUIT) at any time. You'll receive one confirmation and no further texts. Reply START to resubscribe.",
      "For help: reply HELP, email contact@n4cluster.com, or call +1 629-290-1191.",
      "Carriers are not liable for delayed or undelivered messages.",
      "Your mobile information is handled under our Privacy Policy (https://www.n4cluster.com/privacy). Mobile numbers and SMS opt-in data are never sold or shared with third parties for marketing or promotional purposes.",
    ]);
  });

  it("is rendered by the Terms page under the #sms anchor, with a current date", () => {
    const page = read("app/terms/page.tsx");
    expect(page).toContain("id={smsAnchor}");
    expect(page).toContain("smsPrograms.map");
    // The 2FA campaign quotes one program block, so each block carries the shared lines.
    expect(page).toMatch(/smsPrograms\.map\([\s\S]*program\.items\.map[\s\S]*smsSharedItems\.map[\s\S]*\)\)\}/);
    expect(page).not.toContain("smsSharedTitle");
    expect(page).toContain("Last updated: November 30, 2026");
  });
});

describe("SMS privacy wording", () => {
  it("describes all three programs", () => {
    expect(smsPrivacyHeading).toBe("Text messaging (SMS)");
    expect(smsPrivacyIntro).toBe(
      "N4Cluster sends three text message programs, each with its own opt-in, described in our SMS Terms (https://www.n4cluster.com/terms#sms): order notifications (https://www.n4cluster.com/sms/orders), verification codes (https://www.n4cluster.com/sms/verification), and N4Cluster Deals (https://www.n4cluster.com/sms/deals). N4Cluster Deals sends recurring marketing texts about restaurants you have ordered from, only if you check the separate, optional marketing box. Consent to marketing texts is not a condition of purchase. Message frequency varies. Replying STOP to an N4Cluster text ends texts from that program. Message and data rates may apply."
    );
  });

  it("keeps the exact non-sharing sentence carriers require, with no carve-out", () => {
    expect(smsPrivacyStatement).toBe(
      "No mobile information will be shared with third parties/affiliates for marketing/promotional purposes. All the above categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties."
    );
    expect(smsPrivacyStatement).not.toMatch(/except|service provider/i);
  });

  it("is rendered by the Privacy page under the #sms anchor, with a current date", () => {
    const page = read("app/privacy/page.tsx");
    expect(page).toContain("id={smsAnchor}");
    expect(page).toContain("{smsPrivacyHeading}");
    expect(page).toContain("<LinkedText text={smsPrivacyIntro} />");
    expect(page).toContain("{smsPrivacyStatement}");
    expect(page).toContain("Last updated: November 30, 2026");
  });

  it("names Stripe as the payment processor, matching the homepage", () => {
    const page = read("app/privacy/page.tsx");
    expect(page).toContain("such as Stripe and other");
    expect(page).not.toMatch(/Square/);
  });

  it("is not contradicted by a broader sharing clause elsewhere in the policy", () => {
    // The stricter statement only allows delivery providers. A leftover clause
    // allowing consent-management or support vendors would conflict with it.
    const page = read("app/privacy/page.tsx");
    expect(page).not.toContain("consent management, customer support");
    expect(page).not.toContain("participating restaurants may send");
    expect(page).not.toContain("opt out of promotional SMS");
    const flat = page.replace(/\s+/g, " ");
    expect(flat).not.toContain("does not currently send marketing text");
    // Restaurant SMS programs exist (N4Cluster sends on the restaurant's behalf),
    // so the policy must not say Deals is the only marketing SMS.
    expect(flat).not.toContain("only through N4Cluster Deals");
    expect(flat).not.toContain("Restaurants do not send marketing texts through N4Cluster");
    expect(flat).toContain(
      'N4Cluster sends marketing text messages through N4Cluster Deals, its own program, to diners who opt in to it separately. N4Cluster also sends marketing text messages on behalf of participating restaurants that run their own program (restaurants that run their own SMS programs publish their own terms and privacy policy on their own websites), only to diners who opt in to that specific restaurant’s program. N4Cluster keeps the consent records for those programs as the restaurant’s technology provider. Mobile numbers and SMS opt-in data are not shared with third parties or affiliates for their marketing or promotional purposes. Restaurants do not receive diners’ phone numbers or email addresses from N4Cluster’s marketing programs.'
    );
    // Restaurant promotions reach customers by email only, so they can't read as restaurant texts.
    expect(flat).toContain(
      "Participating restaurants may use N4Cluster tools to create promotions or Flash Sales and communicate them to eligible customers by email."
    );
  });

  it("tells diners how to stop N4Cluster Deals in the Section 8 opt-out paragraph", () => {
    const page = read("app/privacy/page.tsx");
    const flat = page.replace(/\s+/g, " ");
    const optOut = /You may opt out of promotional email[^<]*/.exec(flat)![0];
    expect(optOut).toContain(
      "You may stop N4Cluster Deals texts, or texts from a restaurant’s program, at any time by replying STOP."
    );
  });

  it("excludes SMS opt-in data from every disclosure category in Section 5", () => {
    const page = read("app/privacy/page.tsx");
    const section5 = page.slice(page.indexOf('id="how-we-disclose"'), page.indexOf("We do not sell personal information"));
    expect(section5.replace(/\s+/g, " ")).toContain(
      "All the above categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties. See"
    );
    expect(section5).not.toContain("We share those only");
    expect(section5).toContain('<a href="#sms">Text messaging (SMS)</a>');
  });
});

describe("SMS Terms program anchors", () => {
  it("gives each program its own anchor and keeps #sms on the parent heading", () => {
    expect(smsPrograms.map((p) => p.anchor)).toEqual(["sms-orders", "sms-verification", "sms-deals"]);
    const page = read("app/terms/page.tsx");
    expect(page).toContain("id={smsAnchor}");
    expect(page).toContain("<h3 id={program.anchor}");
  });

  it("names N4Cluster Deals as a marketing program of N4Cluster Inc, with every required term", () => {
    const deals = smsPrograms.find((p) => p.anchor === "sms-deals")!;
    const text = [...deals.items, ...smsSharedItems].join(" ");
    expect(deals.items[0]).toBe(
      "Program: N4Cluster Deals, a marketing text program of N4Cluster Inc. Recurring automated marketing texts, sent by N4Cluster. Program details: https://www.n4cluster.com/sms/deals."
    );
    for (const required of [
      "Consent is not a condition of purchase.",
      "message frequency varies",
      "Message and data rates may apply.",
      "reply HELP, email contact@n4cluster.com",
      "reply STOP (or UNSUBSCRIBE, CANCEL, END, QUIT)",
      "Reply START to resubscribe.",
      "Carriers are not liable for delayed or undelivered messages.",
      "https://www.n4cluster.com/privacy",
      "box is never pre-checked",
    ]) expect(text).toContain(required);
  });
});

describe("SMS links from every page", () => {
  it("puts SMS Terms in the footer next to Privacy and Terms", () => {
    const footer = read("components/layout/SiteFooter.tsx");
    expect(footer.indexOf("<SmsFooterLinks")).toBeGreaterThan(footer.indexOf('href="/terms"'));
    expect(smsFooterLinks("/")[0]).toEqual({ label: "SMS Terms", href: "/terms#sms" });
  });
});
