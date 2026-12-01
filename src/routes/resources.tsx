import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { PAGE_SEO, seoHead } from "@/lib/seo";
import { GlassButton } from "@/components/glass-button";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Footer as SiteFooter } from "@/components/site-footer";
import { Highlight, LOGO_FONT, SectionLabel } from "@/components/brand-logo";
import hero from "@/assets/insights-hero.jpg";
import { postsSeed, fetchInsights, type Post } from "@/lib/insights";

export const Route = createFileRoute("/resources")({
  // This route is also the parent of every article (/resources/<slug>). Only set the Resources
  // page's own tags when it's the page being shown, so articles get exactly one canonical.
  head: ({ matches, match }) =>
    matches[matches.length - 1]?.routeId === match.routeId ? seoHead(PAGE_SEO.resources, "/resources") : {},
  component: ResourcesRoot,
});

const tags = ["All", ...Array.from(new Set(postsSeed.map((p) => p.tag)))];

function PostCard({ post }: { post: Post }) {
  const [i, setI] = useState(0);
  const n = post.images.length;
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % n), 4000);
    return () => clearInterval(t);
  }, [n, i]);
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-navy/10 bg-card shadow-[0_14px_36px_-22px] shadow-navy/30 transition duration-300 hover:-translate-y-1.5 hover:border-gold-line">
      <div className="relative aspect-[4/3] overflow-hidden bg-navy">
        {post.images.map((src, k) => (
          <img key={k} src={src} alt={k === 0 ? post.title : ""} loading="lazy" className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out ${k === i ? "opacity-100" : "opacity-0"}`} />
        ))}
        <span className="absolute right-3 top-3 rounded-md bg-navy/70 px-2 py-1 text-xs font-bold tracking-wider text-primary-foreground backdrop-blur" style={LOGO_FONT}>{i + 1} / {n}</span>
        <button aria-label="Previous image" onClick={() => setI((i - 1 + n) % n)} className="absolute left-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-primary-foreground/30 bg-navy/60 text-primary-foreground backdrop-blur hover:bg-navy"><ArrowLeft className="h-4 w-4" /></button>
        <button aria-label="Next image" onClick={() => setI((i + 1) % n)} className="absolute right-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-primary-foreground/30 bg-navy/60 text-primary-foreground backdrop-blur hover:bg-navy"><ArrowRight className="h-4 w-4" /></button>
        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2 rounded-full bg-navy/60 px-3 py-2 backdrop-blur">
          {post.images.map((_, k) => <button key={k} aria-label={`Image ${k + 1}`} onClick={() => setI(k)} className={`h-2 w-2 rounded-full ${k === i ? "bg-gold" : "bg-primary-foreground/50"}`} />)}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-navy/70" style={LOGO_FONT}><span className="size-1.5 shrink-0 rounded-full bg-gold" />{post.tag}</p>
        <h2 className="mt-3 font-display text-lg font-bold leading-snug text-navy">{post.title}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{post.excerpt}</p>
        <div className="mt-auto flex gap-2 pt-5">
          <GlassButton as={Link} to="/resources/$slug" params={{ slug: post.id }} size="sm">
            Read More <ArrowUpRight className="h-4 w-4" />
          </GlassButton>
        </div>
      </div>
    </article>
  );
}

function ResourcesPage() {
  const [tag, setTag] = useState("All");
  const [allPosts, setAllPosts] = useState<Post[]>(postsSeed);

  useEffect(() => {
    void fetchInsights().then(setAllPosts);
  }, []);

  const list = tag === "All" ? allPosts : allPosts.filter((p) => p.tag === tag);
  return (
    <>
      <main className="bg-off pb-24">
        <section className="relative isolate overflow-hidden bg-navy pb-28 pt-40 text-center text-primary-foreground">
          <img src={hero} alt="" width={1920} height={832} className="absolute inset-0 -z-20 h-full w-full object-cover" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy/70 via-navy/40 to-navy/80" />
          <div className="page-shell">
            <p><SectionLabel light>Knowledge & Perspectives</SectionLabel></p>
            <h1 className="mt-6 font-display text-4xl font-extrabold leading-tight sm:text-6xl">ADZVO <Highlight dark>Resources</Highlight></h1>
            <p className="mx-auto mt-7 max-w-xl text-primary-foreground/80">Practical thinking on brands, growth, AI and the creative ideas shaping how businesses connect with people.</p>
          </div>
        </section>
        <div className="page-shell relative z-10 -mt-6 flex flex-wrap justify-center gap-3">
          {tags.map((t) => (
            <button key={t} onClick={() => setTag(t)} aria-pressed={t === tag} className={`rounded-xl border px-5 py-2.5 text-sm font-semibold shadow-lg shadow-navy/10 transition ${t === tag ? "border-gold bg-gold text-navy" : "border-navy/10 bg-card text-navy hover:border-gold"}`}>{t}</button>
          ))}
        </div>
        <section className="page-shell mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((p) => <PostCard key={p.title} post={p} />)}
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

function ResourcesRoot() {
  const matches = useRouterState({ select: (s) => s.matches });
  const isChild = matches.some((m) => m.routeId === "/resources/$slug");
  if (isChild) return <Outlet />;
  return <ResourcesPage />;
}
