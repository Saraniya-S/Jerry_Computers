import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { policyLinks } from "@/config/site";
import { PlaceholderPage } from "@/components/layout/PlaceholderPage";
import { getPolicy, LAST_UPDATED, type PolicySlug } from "@/data/policies";
import { getSettings } from "@/lib/server/settings";

const slugOf = (href: string) => href.split("/").pop()!;

export function generateStaticParams() {
  return policyLinks.map((p) => ({ slug: slugOf(p.href) }));
}

export async function generateMetadata({ params }: PageProps<"/policies/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return { title: policyLinks.find((p) => slugOf(p.href) === slug)?.label.replace(/^./, (c) => c.toUpperCase()) ?? "Policy" };
}

// The slug is URL data, so it's read inside a Suspense boundary; the shell shows straight away on navigation.
export default function PolicyPage({ params }: PageProps<"/policies/[slug]">) {
  return (
    <Suspense fallback={<PlaceholderPage eyebrow="Policies" title="Policy" />}>
      <Policy params={params} />
    </Suspense>
  );
}

async function Policy({ params }: Pick<PageProps<"/policies/[slug]">, "params">) {
  const { slug } = await params;
  const link = policyLinks.find((p) => slugOf(p.href) === slug);
  if (!link) notFound();
  const policy = getPolicy(slug as PolicySlug, await getSettings("shop"));

  return (
    <PlaceholderPage eyebrow="Policies" title={policy.title} intro={policy.intro}>
      <p className="-mt-8 mb-10 text-sm text-fg-dim">Last updated {LAST_UPDATED}</p>
      <div className="grid gap-12 lg:grid-cols-[220px_minmax(0,1fr)]">
        <nav aria-label="Policies" className="lg:sticky lg:top-28 lg:h-fit">
          <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
            {policyLinks.map((p) => {
              const current = p.href === link.href;
              return (
                <li key={p.href}>
                  <Link
                    href={p.href}
                    aria-current={current ? "page" : undefined}
                    className={`block rounded-lg px-3 py-2 text-sm ${current ? "bg-brand/[0.08] font-medium text-brand" : "text-fg-muted hover:bg-ink-900 hover:text-fg"}`}
                  >
                    {p.label.replace(/^./, (c) => c.toUpperCase())}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <article className="max-w-3xl">
          {policy.sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-28 border-t border-line py-8 first:border-t-0 first:pt-0">
              <h2 className="text-xl font-medium tracking-[-0.02em] text-fg">{s.heading}</h2>
              <div className="mt-4 space-y-3 text-[0.95rem] leading-relaxed text-fg-muted">{s.body}</div>
            </section>
          ))}
        </article>
      </div>
    </PlaceholderPage>
  );
}
