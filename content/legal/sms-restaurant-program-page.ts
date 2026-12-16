import { restaurantSmsAnchor, type RestaurantSmsProgram } from "@/content/legal/sms-restaurant-programs";

/**
 * The opt-in landing page for one restaurant's own SMS marketing program (its 10DLC Marketing
 * campaign), at /sms/restaurant-programs/<slug>. A carrier reviewer cannot see the restaurant's
 * checkbox on the live storefront until the campaign is approved (the bff shows it only when
 * SMS_TENANT_PROGRAM_CONSENT_ENABLED is on and the program is APPROVED), so this page shows the
 * exact wording. Marketing only, and only this restaurant: it must not describe, show or link to
 * N4Cluster Deals, order texts or verification codes (tests/sms-restaurant-program-page.test.ts).
 */

export type RestaurantProgramSample = { event: string; body: string };

export type RestaurantProgramPage = {
  /** URL segment under /sms/restaurant-programs/. */
  slug: string;
  /** Must match a restaurantSmsPrograms entry (the Restaurant SMS programs section of /terms). */
  name: RestaurantSmsProgram["name"];
  /** The restaurant's online ordering site, where the checkbox is shown. */
  website: string;
  /** The samples registered with this restaurant's campaign, verbatim. */
  samples: readonly RestaurantProgramSample[];
  /** Cropped screenshots of the checkbox, unchecked. Empty until captured. */
  screenshots: readonly { src: string; width: number; height: number; caption: string }[];
};

const BUSINESS_NAME_TOKEN = "{restaurant}";

/** Checkbox label, verbatim from the bff's SMS_TENANT_V2_LABEL (unchanged in consent sms-tenant-v3-2026-12). */
const TENANT_V2_LABEL = `Text me offers from ${BUSINESS_NAME_TOKEN}, including reminders about unfinished orders.`;

/** Disclosure beneath the checkbox, verbatim from the bff's sms-tenant-v3-2026-12 disclosure (v2 without the reply-Y clause) plus its link parts. */
const TENANT_V2_DISCLOSURE_BODY = `By checking this box, you agree to receive recurring automated marketing text messages from ${BUSINESS_NAME_TOKEN} (sent by N4Cluster on its behalf) at the number provided, including reminders about orders you didn't finish. Up to 10 msgs/month. Msg & data rates may apply. Reply STOP to opt out, HELP for help. Consent is not a condition of purchase. Mobile information will not be shared with third parties or affiliates for marketing or promotional purposes. See `;

export type DisclosurePart = { type: "text"; text: string } | { type: "link"; text: string; href: string };

const fill = (text: string, name: string) => text.split(BUSINESS_NAME_TOKEN).join(name);

export const restaurantCheckboxLabel = (name: string) => fill(TENANT_V2_LABEL, name);

export const restaurantDisclosureParts = (name: string): DisclosurePart[] => [
  { type: "text", text: fill(TENANT_V2_DISCLOSURE_BODY, name) },
  { type: "link", text: "SMS Terms", href: `/terms#${restaurantSmsAnchor}` },
  { type: "text", text: " and " },
  { type: "link", text: "Privacy Policy", href: "/privacy" },
  { type: "text", text: "." },
];

export const restaurantDisclosure = (name: string) =>
  restaurantDisclosureParts(name)
    .map((p) => p.text)
    .join("");

export const restaurantProgramPages: readonly RestaurantProgramPage[] = [
  {
    slug: "pasta-and-pita-grill",
    name: "Pasta and Pita Grill",
    website: "https://pastaandpitagrill.com",
    samples: [
      {
        event: "Offer",
        body: "Pasta and Pita Grill: 15% off your next online order this weekend with code WEEKEND15. Order at https://pastaandpitagrill.com. Reply STOP to opt out.",
      },
      {
        event: "New menu item",
        body: "Pasta and Pita Grill: New on the menu, chicken shawarma bowls. Try one this week at https://pastaandpitagrill.com. Reply STOP to opt out.",
      },
    ],
    screenshots: [
      {
        src: "/sms/restaurant-programs/pasta-and-pita-grill-checkout.png",
        width: 1288,
        height: 924,
        caption:
          "Checkout on Pasta and Pita Grill's live online ordering site (pastaandpitagrill.com/en/checkout), captured December 16, 2026: the restaurant's marketing checkbox, unchecked, below the separate order-text checkbox",
      },
    ],
  },
];

export const restaurantProgramPage = (slug: string) => restaurantProgramPages.find((p) => p.slug === slug);

export const restaurantProgramPath = (slug: string) => `/sms/restaurant-programs/${slug}`;

/** Section text for one restaurant's page. */
export const restaurantPageText = (p: RestaurantProgramPage, legalName: string, location: string) => ({
  title: `${p.name} — Marketing Text Messages`,
  whoSends: `${p.name} (${legalName}), a restaurant in ${location}, runs this SMS marketing program. N4Cluster Inc, the restaurant's online ordering technology provider, sends the texts on its behalf. ${p.name} is the sender named in each message.`,
  whatYouGet: `Recurring automated marketing texts from ${p.name}: offers, new menu items, and reminders about orders you didn't finish (only if you reply Y to confirm).`,
  optInSteps: [
    `Order on ${p.name}'s online ordering site (${p.website}), or open your account settings there.`,
    `Check the separate, optional box "${restaurantCheckboxLabel(p.name)}" It is unchecked by default, and your order goes through whether or not you check it.`,
  ],
  terms: `Up to 10 msgs/month. Msg & data rates may apply. Reply STOP (or UNSUBSCRIBE, CANCEL, END, QUIT) at any time to opt out; you'll receive one confirmation and no further texts from ${p.name}'s program. Reply HELP for help, contact the restaurant, or email contact@n4cluster.com. Consent is not a condition of purchase. Carriers are not liable for delayed or undelivered messages.`,
  sampleNote: "Offers and dishes vary; these are the sample messages registered for this program.",
  noSharing: "Mobile information will not be shared with third parties or affiliates for marketing or promotional purposes.",
  privacy: `${p.name} and N4Cluster use your mobile number only to send this program's texts and to honor your opt-out. See the Restaurant SMS programs section of the SMS Terms and the Privacy Policy.`,
  screenshotAlt: `${p.name} marketing text checkbox, unchecked by default, with disclosure.`,
});

/** Words that must not appear on a restaurant program page: they belong to other programs. */
export const restaurantPageForbidden = ["N4Cluster Deals", "order updates", "verification", "one-time", "2FA", "transactional"] as const;
