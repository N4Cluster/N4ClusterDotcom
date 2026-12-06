import { JsonLd, breadcrumb } from "@/lib/jsonld";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { proseClasses } from "@/lib/prose";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { siteConfig } from "@/content/site/settings";
import { resources } from "@/content/pages/resources";
import type { ArticleBlock } from "@/components/sections/ResourceCard";

/** Paragraph text with `[label](/path)` links. Internal paths use next/link. */
function Inline({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        return m ? (
          <Link key={i} href={m[2]} className="text-green-deep underline underline-offset-2">
            {m[1]}
          </Link>
        ) : (
          part
        );
      })}
    </>
  );
}

function Block({ block }: { block: ArticleBlock }) {
  const text = "text-ink-2 leading-relaxed text-base";
  if (typeof block === "string")
    return (
      <p className={`${text} mb-6`}>
        <Inline text={block} />
      </p>
    );
  if ("h2" in block)
    return <h2 className="font-display text-2xl font-bold text-ink mt-12 mb-4">{block.h2}</h2>;
  if ("h3" in block)
    return <h3 className="font-display text-xl font-bold text-ink mt-8 mb-3">{block.h3}</h3>;
  if ("ul" in block || "ol" in block) {
    const ordered = "ol" in block;
    const items = ordered ? block.ol : block.ul;
    const List = ordered ? "ol" : "ul";
    return (
      <List className={`${text} mb-6 pl-6 space-y-2 ${ordered ? "list-decimal" : "list-disc"}`}>
        {items.map((item, i) => (
          <li key={i}>
            <Inline text={item} />
          </li>
        ))}
      </List>
    );
  }
  if ("sources" in block)
    return (
      <ul className={`${text} mb-6 pl-6 space-y-2 list-disc`}>
        {block.sources.map((s) => (
          <li key={s.href}>
            <a
              href={s.href}
              {...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="text-green-deep underline underline-offset-2 break-words"
            >
              {s.label}
            </a>
            {s.note && <span className="text-muted"> ({s.note})</span>}
          </li>
        ))}
      </ul>
    );
  const { head, rows, caption } = block.table;
  return (
    <div className="mb-8 overflow-x-auto rounded-2xl border border-line bg-white">
      <table className="w-full text-left text-sm">
        {caption && <caption className="p-3 text-left text-xs text-muted">{caption}</caption>}
        <thead className="bg-cream-3 text-ink">
          <tr>
            {head.map((h) => (
              <th key={h} scope="col" className="px-4 py-3 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="text-ink-2">
          {rows.map((row, i) => (
            <tr key={i} className="border-t border-line">
              {row.map((cell, j) => (
                <td key={j} className="px-4 py-3 align-top">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function findResource(slug: string) {
  return resources.find((r) => r.href === `/resources/${slug}`);
}

export async function generateStaticParams() {
  return resources
    .filter((r) => r.body && r.body.length > 0)
    .map((r) => ({ slug: r.href.replace("/resources/", "") }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resource = findResource(slug);
  if (!resource) return {};
  return {
    title: resource.metaTitle ?? resource.title,
    description: resource.metaDescription ?? resource.excerpt,
    openGraph: {
      type: "article",
      publishedTime: resource.date,
      authors: [siteConfig.founder.name],
    },
    // The root layout sets an explicit twitter image, which wins over the file convention.
    twitter: { images: [`${siteConfig.url}${resource.href}/opengraph-image`] },
  };
}

export default async function ResourceArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resource = findResource(slug);

  if (!resource || !resource.body) {
    notFound();
  }

  const url = `${siteConfig.url}${resource.href}`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: resource.title,
    description: resource.excerpt,
    datePublished: resource.date,
    dateModified: resource.date,
    mainEntityOfPage: url,
    image: `${url}/opengraph-image`,
    author: {
      "@type": "Person",
      "@id": `${siteConfig.url}${siteConfig.founder.path}`,
      name: siteConfig.founder.name,
      jobTitle: siteConfig.founder.jobTitle,
      url: `${siteConfig.url}${siteConfig.founder.path}`,
      worksFor: { "@id": `${siteConfig.url}/#organization` },
    },
    publisher: { "@id": `${siteConfig.url}/#organization` },
  };

  return (
    <>
    <JsonLd data={articleSchema} />
    <JsonLd data={breadcrumb([["Resources", "/resources"], [resource.title, resource.href]])} />
    <section className="bg-cream pt-12 pb-16 md:pt-16">
      <Container size="sm">
        <Link
          href="/resources"
          className="inline-flex items-center gap-1.5 text-sm text-ink-3 hover:text-ink transition-colors mb-8"
        >
          <ArrowLeft size={14} />
          Back to Resources
        </Link>

        <div className="mb-6 flex items-center gap-3">
          <Badge variant="accent">{resource.category}</Badge>
          {resource.readTime && (
            <span className="text-xs text-muted">{resource.readTime}</span>
          )}
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink leading-tight mb-4">
          {resource.title}
        </h1>
        <p className={`text-lg text-ink-3 leading-relaxed ${resource.byline ? "mb-4" : "mb-12"}`}>
          {resource.excerpt}
        </p>
        {resource.byline && resource.date && (
          <p className="text-sm text-ink-3 mb-12">
            By{" "}
            <Link href={siteConfig.founder.path} className="font-semibold text-ink underline underline-offset-2">
              {siteConfig.founder.name}
            </Link>
            , {siteConfig.founder.jobTitle} of {siteConfig.name} · Last updated{" "}
            <time dateTime={resource.date}>
              {new Date(`${resource.date}T00:00:00Z`).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" })}
            </time>
          </p>
        )}

        <article className={`${proseClasses} prose-lg`}>
          {resource.body.map((block, i) => (
            <Block key={i} block={block} />
          ))}
        </article>

        {resource.byline && (
          <p className="mt-10 text-base text-ink-2">
            <Inline text="Run your own numbers in the [savings calculator](/roi-calculator), or see [pricing](/pricing)." />
          </p>
        )}

        <div className="mt-16 pt-8 border-t border-line">
          <Link
            href="/resources"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-ink-2 transition-colors"
          >
            <ArrowLeft size={14} />
            Back to all resources
          </Link>
        </div>
      </Container>
    </section>
    </>
  );
}
