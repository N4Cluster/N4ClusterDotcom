/**
 * Single source for the commercial facts the marketing site displays.
 *
 * These numbers were previously hardcoded in ten files, which is how the site
 * ended up with a fee claim next to an answer that omitted card processing.
 * Anything quoting a fee should import from here so a change lands everywhere
 * at once. Model: no monthly fee, no setup fee, no commission; the merchant pays
 * a flat per-order fee, the diner pays the same fee at checkout.
 *
 * Processing is an ILLUSTRATIVE assumption, not a quoted processor rate, and is
 * only ever used to build example arithmetic. It must always be presented as an
 * assumption with its basis stated.
 */

/** N4Cluster merchant fee per order. There is no monthly or setup fee. */
export const PER_ORDER_FEE = 0.99;

/** Default fee a diner sees at checkout, unless the restaurant absorbs it. */
export const DINER_FEE = 0.99;

/**
 * Illustrative card-processing assumption used in worked examples.
 * Not a processor quote; the charged amount may differ (taxes, tips, fees).
 */
export const PROCESSING_RATE = 0.029;
export const PROCESSING_FLAT = 0.3;

/** Short display strings, so wording stays identical wherever fees are quoted. */
export const priceDisplay = {
  perOrder: "$0.99 per order",
  /** The headline merchant fee, used as one phrase. */
  merchantFees: "$0.99 per order, no monthly fee",
  dinerFee: "$0.99",
  cancel: "Month-to-month. Cancel with 30 days' written notice.",
} as const;

/**
 * The qualifiers that must accompany a fee claim: card processing and delivery
 * costs are always distinguished from N4Cluster's fees.
 */
export const feeQualifiers = {
  commission:
    "No commission, ever. Card processing and any delivery charges are separate.",
  separateCharges:
    "Card processing and any delivery charges are separate. Diners normally pay a $0.99 Neighborhood fee unless the restaurant chooses to absorb it.",
  noMonthly:
    "No setup fee and no monthly fee. You pay nothing in a month with no orders.",
  rateStability:
    "The published per-order rate does not increase merely because an order value or your order volume goes up.",
} as const;

/** The 4 N's of N4Cluster: shown in full on /pricing, titles only on the homepage. */
export const protections = [
  {
    title: "No commission.",
    body: "We charge a fixed fee per order, never a percentage. A $200 order costs you the same as a $20 one. Card processing is charged separately by your processor.",
  },
  {
    title: "No hidden fees.",
    body: "No setup fee and no monthly fee. The per-order fee is quoted up front, and ordering, rewards, growth tools and delivery coordination are included. There are no add-on modules, upgrade tiers, minimums or surprise line items.",
  },
  {
    title: "No price-matching rules.",
    body: "You never have to match the prices on delivery apps. What you charge on your own site is your call.",
  },
  {
    title: "No surprise changes.",
    body: "Any pricing change comes with 90–180 days' written notice, and increases are capped by a formula. If we ever materially change the pricing model, you can leave without penalty.",
  },
];
