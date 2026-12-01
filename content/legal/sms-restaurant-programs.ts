/**
 * Terms for restaurant-run SMS marketing programs that N4Cluster sends as the
 * restaurant's technology provider (owner decision 2026-11-30: these programs
 * use N4Cluster-hosted SMS Terms). The restaurant-program checkbox in the
 * storefront (bff consent sms-tenant-v2-2026-12) links "SMS Terms" to
 * /terms#sms-restaurant-programs, and each restaurant's 10DLC campaign registers
 * that URL. Carrier vetting compares this text with the registration, so a
 * wording change must be matched in the checkbox copy and the registrations.
 */

export const restaurantSmsAnchor = "sms-restaurant-programs";

export const restaurantSmsHeading = "Restaurant SMS programs";

export const restaurantSmsIntro =
  "Some restaurants that use N4Cluster for online ordering run their own SMS marketing program. N4Cluster sends the texts on the restaurant's behalf as its technology provider. The restaurant is the sender named in each message.";

export const restaurantSmsProgramListIntro = "Current programs:";

export type RestaurantSmsProgram = {
  /** Name used as the sender in each message. */
  name: string;
  legalName: string;
  location: string;
};

/** Add a restaurant here when its program goes live; remove it when the program ends. */
export const restaurantSmsPrograms: readonly RestaurantSmsProgram[] = [
  { name: "Pasta and Pita Grill", legalName: "Pulaski Gyro Kitchen LLC", location: "Columbia, Tennessee" },
];

export const formatRestaurantSmsProgram = (p: RestaurantSmsProgram) => `${p.name} (${p.legalName}), ${p.location}`;

export const restaurantSmsItems = [
  "How to join: check the optional box at checkout or in your account on the restaurant's online ordering site. The box is never pre-checked.",
  "What you'll receive: recurring automated marketing texts from that restaurant: offers, new menu items, and reminders about orders you didn't finish (only if you reply Y to confirm).",
  "Frequency: Up to 10 msgs/month.",
  "Msg & data rates may apply.",
  "To stop: reply STOP (or UNSUBSCRIBE, CANCEL, END, QUIT) at any time. You'll receive one confirmation and no further texts from that restaurant's program.",
  "For help: reply HELP, contact the restaurant, or email contact@n4cluster.com.",
  "Consent is not a condition of purchase.",
  "Carriers are not liable for delayed or undelivered messages.",
  "Mobile information will not be shared with third parties or affiliates for marketing or promotional purposes.",
] as const;
