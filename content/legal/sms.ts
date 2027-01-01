/**
 * SMS program wording registered with our Telnyx 10DLC campaigns (brand
 * "N4Cluster", TCR ID BN2CZLB): the Low Volume Mixed campaign C7Q0BFG for
 * order notifications, the 2FA campaign C9LCZ0T for verification codes, and
 * the Marketing campaign "N4Cluster Deals" (TCR C1DB2ES, resubmitted Nov 2026).
 *
 * Carrier vetting compares these pages against the campaign forms, so the text
 * here is verbatim and must not be reworded. A change to any string means the
 * campaign registrations (and the storefront opt-in copy) must change with it.
 */

/** Anchor for both /terms#sms and /privacy#sms, linked from the campaign forms. */
export const smsAnchor = "sms";

export const smsTermsHeading = "Text Messaging (SMS) Terms";

export const smsTermsIntro =
  'N4Cluster Inc ("N4Cluster") operates three text message programs of its own, each with its own opt-in. Order notifications and verification codes never include marketing. N4Cluster Deals is our marketing program and is sent only to diners who opt in to it separately. N4Cluster also sends marketing texts on behalf of participating restaurants that run their own programs. Restaurants that run their own SMS programs publish their own terms and privacy policy on their own websites.';

export const smsPrograms = [
  {
    title: "1. Order notifications",
    anchor: "sms-orders",
    items: [
      "Who: diners who order from a restaurant through an N4Cluster-powered storefront.",
      'How to join: check "Text me updates about this order from N4Cluster" at checkout. Consent is not a condition of purchase.',
      "What you'll receive: texts about that order only, including order confirmation, ready-for-pickup alerts, delivery status with tracking links, a final request to rate your order, and replies to your order support questions.",
      "Frequency: message frequency varies by order.",
    ],
  },
  {
    title: "2. Verification codes",
    anchor: "sms-verification",
    items: [
      "Program: N4Cluster Verification Codes.",
      "Who: diners using N4Cluster-powered storefronts.",
      'How to join: enter your mobile number and tap "Send code" when signing up, logging in, recovering your account, or changing your phone number.',
      "What you'll receive: a one-time passcode that expires in 10 minutes. No links, no marketing.",
      "Frequency: 1 message per request.",
      "Consent is not a condition of purchase.",
    ],
  },
  {
    title: "3. N4Cluster Deals",
    anchor: "sms-deals",
    items: [
      "Program: N4Cluster Deals, a marketing text program of N4Cluster Inc. Recurring automated marketing texts, sent by N4Cluster. Program details: https://www.n4cluster.com/sms/deals.",
      "Who: diners who check the optional N4Cluster Deals box at checkout or in account settings. The box is never pre-checked.",
      "What you'll receive: offers, new menu items and reminders to order again from restaurants you have ordered from on N4Cluster. Restaurants do not send these texts and never receive your SMS consent.",
      "Frequency: message frequency varies.",
      "Consent is not a condition of purchase.",
    ],
  },
] as const;

/** Rendered under every program, so each program block stands alone when quoted. */
export const smsSharedItems = [
  "Message and data rates may apply.",
  "To stop: reply STOP (or UNSUBSCRIBE, CANCEL, END, QUIT) at any time. You'll receive one confirmation and no further texts. Reply START to resubscribe.",
  "For help: reply HELP, email contact@n4cluster.com, or call +1 629-290-1191.",
  "Carriers are not liable for delayed or undelivered messages.",
  "Your mobile information is handled under our Privacy Policy (https://www.n4cluster.com/privacy). Mobile numbers and SMS opt-in data are never sold or shared with third parties for marketing or promotional purposes.",
] as const;

export const smsPrivacyHeading = "Text messaging (SMS)";

/** First paragraph of the Privacy Policy's SMS subsection. */
export const smsPrivacyIntro =
  "N4Cluster sends three text message programs, each with its own opt-in, described in our SMS Terms (https://www.n4cluster.com/terms#sms): order notifications (https://www.n4cluster.com/sms/orders), verification codes (https://www.n4cluster.com/sms/verification), and N4Cluster Deals (https://www.n4cluster.com/sms/deals). N4Cluster Deals sends recurring marketing texts about restaurants you have ordered from, only if you check the separate, optional marketing box. Consent to marketing texts is not a condition of purchase. Message frequency varies. Replying STOP to an N4Cluster text ends texts from that program. Message and data rates may apply.";

/** The sentence carrier reviewers look for in the Privacy Policy. */
export const smsPrivacyStatement =
  "No mobile information will be shared with third parties/affiliates for marketing/promotional purposes. All the above categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.";
