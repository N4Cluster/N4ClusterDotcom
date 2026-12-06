import type { Metadata } from "next";

// page.tsx is a client component, so its metadata lives here.
export const metadata: Metadata = {
  // Own template so article titles below keep the "| N4Cluster" suffix.
  title: {
    default: "Resources — Insights on Local Commerce for Restaurants",
    template: "%s | N4Cluster",
  },
  description:
    "Practical thinking on owning your customers, keeping your margin, neighborhood demand, and growth tools that wait for your OK.",
};

export default function ResourcesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
