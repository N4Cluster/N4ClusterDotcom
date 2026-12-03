import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { proseClasses } from "@/lib/prose";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/content/site/settings";
import { restaurantSmsPrograms } from "@/content/legal/sms-restaurant-programs";
import {
  restaurantCheckboxLabel,
  restaurantDisclosureParts,
  restaurantPageText,
  restaurantProgramPage,
  restaurantProgramPages,
} from "@/content/legal/sms-restaurant-program-page";

/**
 * The opt-in page for one restaurant's own SMS marketing campaign. Marketing only and only this
 * restaurant (tests/sms-restaurant-program-page.test.ts). See content/legal/sms-restaurant-program-page.ts.
 */
type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return restaurantProgramPages.map((p) => ({ slug: p.slug }));
}

function load(slug: string) {
  const page = restaurantProgramPage(slug);
  const program = page && restaurantSmsPrograms.find((r) => r.name === page.name);
  if (!page || !program) return null;
  return { page, text: restaurantPageText(page, program.legalName, program.location) };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const loaded = load((await params).slug);
  if (!loaded) return {};
  return {
    title: loaded.text.title,
    description: `${loaded.page.name}'s marketing text program, sent by N4Cluster on its behalf: how to opt in, the exact disclosure, sample messages, and how to get help or stop.`,
  };
}

export default async function RestaurantSmsProgramPage({ params }: Props) {
  const loaded = load((await params).slug);
  if (!loaded) notFound();
  const { page, text } = loaded;
  const { email } = siteConfig.contact;
  const { legalName, street } = siteConfig.company;
  return (
    <section className="bg-cream py-16 sm:py-20">
      <Container size="md">
        <div className={proseClasses}>
          <h1>{text.title}</h1>

          <h2>Who sends these texts</h2>
          <p>{text.whoSends}</p>

          <h2>What you get</h2>
          <p>{text.whatYouGet}</p>

          <h2>How to opt in</h2>
          <ol>
            {text.optInSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          {page.screenshots.map((s) => (
            <figure key={s.src} className="mx-auto w-full max-w-xl">
              <Image
                src={s.src}
                width={s.width}
                height={s.height}
                alt={`${text.screenshotAlt} ${s.caption}.`}
                className="h-auto w-full rounded-lg border border-line"
              />
              <figcaption className="mt-2 text-center text-sm text-muted">{s.caption}</figcaption>
            </figure>
          ))}

          <h2>Disclosure shown beneath the checkbox</h2>
          <p>
            <strong>{restaurantCheckboxLabel(page.name)}</strong>
          </p>
          <p>
            {restaurantDisclosureParts(page.name).map((part, i) =>
              part.type === "link" ? (
                <Link key={i} href={part.href}>
                  {part.text}
                </Link>
              ) : (
                part.text
              ),
            )}
          </p>

          <h2>Frequency, cost, help and stopping</h2>
          <p>{text.terms}</p>

          <h2>Sample messages</h2>
          <p className="text-muted text-sm">{text.sampleNote}</p>
          <ul>
            {page.samples.map((s) => (
              <li key={s.event}>
                <strong>{s.event}</strong>
                <br />
                {s.body}
              </li>
            ))}
          </ul>

          <h2>Privacy</h2>
          <p>{text.noSharing}</p>
          <p>{text.privacy}</p>
          <p>
            <Link href="/terms#sms-restaurant-programs">SMS Terms</Link> · <Link href="/privacy">Privacy Policy</Link>
          </p>

          <hr />
          <p className="text-sm">
            Sent by {legalName}, {street}
            <br />
            <a href={`mailto:${email}`}>{email}</a>
          </p>
        </div>
      </Container>
    </section>
  );
}
