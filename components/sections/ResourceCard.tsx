import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { ArrowRight } from "lucide-react";

/** A plain string is a paragraph. Everything else is an explicit block. */
export type ArticleBlock =
  | string
  | { h2: string }
  | { h3: string }
  | { ul: string[] }
  | { ol: string[] }
  | { sources: { label: string; href: string; note?: string }[] }
  | { table: { head: string[]; rows: string[][]; caption?: string } };

export interface Resource {
  category: string;
  title: string;
  excerpt: string;
  href: string;
  date?: string;
  readTime?: string;
  /** Search-result title, without the " | N4Cluster" suffix the layout adds. Aim for 48 or fewer so the whole title is 60 or fewer. Falls back to `title`. */
  metaTitle?: string;
  /** Search-result description, aim for 130-150 characters. Falls back to `excerpt`. */
  metaDescription?: string;
  /** Show the founder byline and "last updated" date under the title. */
  byline?: boolean;
  body?: ArticleBlock[];
}

interface ResourceCardProps {
  resource: Resource;
}

export function ResourceCard({ resource }: ResourceCardProps) {
  return (
    <Link
      href={resource.href}
      className="group flex flex-col bg-white border border-line rounded-[22px] p-6 hover:shadow-[0_16px_36px_rgba(15,26,58,0.12)] hover:border-ink/30 transition-all duration-200"
    >
      <div className="flex items-center gap-3 mb-4">
        <Badge variant="accent">{resource.category}</Badge>
        {resource.readTime && (
          <span className="text-xs text-muted">{resource.readTime}</span>
        )}
      </div>
      <h3 className="font-display text-base font-bold text-ink leading-snug mb-3">
        {resource.title}
      </h3>
      <p className="text-sm text-ink-3 leading-relaxed flex-1 mb-4">{resource.excerpt}</p>
      <div className="flex items-center gap-1.5 text-sm font-semibold text-ink">
        Read more
        <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
      </div>
    </Link>
  );
}

export function ResourceGrid({ resources }: { resources: Resource[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {resources.map((r) => (
        <ResourceCard key={r.href} resource={r} />
      ))}
    </div>
  );
}
