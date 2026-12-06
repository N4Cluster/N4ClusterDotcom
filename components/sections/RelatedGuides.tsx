import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { resources } from "@/content/pages/resources";

/** Short list of owner-facing guides; `slugs` are /resources/<slug> paths. */
export function RelatedGuides({
  slugs,
  heading = "Guides for restaurant owners",
}: {
  slugs: string[];
  heading?: string;
}) {
  const items = slugs
    .map((s) => resources.find((r) => r.href === `/resources/${s}`))
    .filter((r): r is NonNullable<typeof r> => !!r);
  return (
    <section className="bg-cream py-12 md:py-16">
      <Container size="lg">
        <h2 className="font-display text-2xl font-bold text-ink mb-6">{heading}</h2>
        <ul className="grid gap-4 md:grid-cols-3">
          {items.map((r) => (
            <li key={r.href}>
              <Link
                href={r.href}
                className="group flex h-full flex-col rounded-[22px] border border-line bg-white p-5 hover:border-ink/30 transition-colors"
              >
                <span className="font-display text-base font-bold text-ink leading-snug mb-2">{r.title}</span>
                <span className="flex-1 text-sm text-ink-3 leading-relaxed">{r.excerpt}</span>
                <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
                  Read the guide <ArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm">
          <Link href="/resources" className="font-semibold text-green-deep underline underline-offset-2">
            All resources
          </Link>
        </p>
      </Container>
    </section>
  );
}
