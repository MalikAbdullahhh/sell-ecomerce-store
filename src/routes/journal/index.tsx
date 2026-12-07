import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Eyebrow, FocusIn } from "@/components/site/focus";
import { JournalIndexSkeleton } from "@/components/site/skeletons";
import { catalogApi, mediaUrl } from "@/lib/api";
import { breadcrumbJsonLd, seoHead } from "@/lib/seo";

export const Route = createFileRoute("/journal/")({
  head: () => seoHead("/journal", "Journal \u2014 Gadget Notes & Guides | Tech Gadgets PK", "Notes and guides from the Tech Gadgets PK journal on audio, wearables, smart home and desk tech, part of a MERN ecommerce website demo.", { jsonLd: breadcrumbJsonLd([{"name": "Home", "path": "/"}, {"name": "Journal", "path": "/journal"}]) }),
  component: JournalIndex,
});

function JournalIndex() {
  const { data, isLoading } = useQuery({
    queryKey: ["journals"],
    queryFn: () => catalogApi.journals(),
  });
  const posts = data?.posts || [];

  if (isLoading) return <JournalIndexSkeleton />;

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-12 md:px-10 md:py-20">
      <Eyebrow>{posts.length} entries</Eyebrow>
      <h1 className="mt-2 text-4xl md:text-6xl">Journal</h1>

      {posts.length === 0 ? (
        <p className="mt-12 border border-border p-10 text-center text-muted-foreground">
          No journal entries published yet.
        </p>
      ) : (
        <div className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-3">
          {posts.map((p) => (
            <FocusIn key={p.slug}>
              <Link to="/journal/$slug" params={{ slug: p.slug }} className="crosshair group block">
                <div className="aspect-[4/3] overflow-hidden border border-border">
                  {p.image ? (
                    <img
                      src={mediaUrl(p.image)}
                      alt={p.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="h-full w-full bg-muted" />
                  )}
                </div>
                <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  {p.category} · {p.readTime}
                </p>
                <h2 className="mt-2 text-xl">{p.title}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{p.excerpt}</p>
              </Link>
            </FocusIn>
          ))}
        </div>
      )}
    </div>
  );
}
