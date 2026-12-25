import Link from "next/link";
import { ITEMS_PER_HUB_PAGE } from "@/lib/site";
import { SUBTYPE_LABELS, type ArticleCardDTO } from "@/lib/types";

export default function ClusterHubView({
  title,
  subtitle,
  badge,
  articles,
  currentPage,
  basePath,
}: {
  title: string;
  subtitle: string;
  badge?: string;
  articles: ArticleCardDTO[];
  currentPage: number;
  basePath: string;
}) {
  const totalPages = Math.max(1, Math.ceil(articles.length / ITEMS_PER_HUB_PAGE));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const start = (safePage - 1) * ITEMS_PER_HUB_PAGE;
  const pageItems = articles.slice(start, start + ITEMS_PER_HUB_PAGE);

  const pageHref = (p: number) => (p <= 1 ? `${basePath}/` : `${basePath}/pagina/${p}/`);

  return (
    <section className="py-12 sm:py-16">
      <div className="wrap">
        <div className="rounded-[2.25rem] bg-[#efb98b] p-7 sm:p-10">
          {badge && (
            <span className="inline-flex rounded-full bg-[#261811] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#efb98b]">
              {badge}
            </span>
          )}
          <h1 className="mt-3 font-display text-3xl font-black tracking-tight text-[#261811] sm:text-5xl">
            {title}
          </h1>
          <p className="mt-3 max-w-3xl text-sm sm:text-base leading-relaxed text-[#3d281e]">
            {subtitle}
          </p>
          <p className="mt-4 font-mono text-xs font-bold text-[#593e31]">
            {articles.length} publicaciones activas · Página {safePage} de {totalPages}
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pageItems.map((item) => (
            <Link
              key={item.slug}
              href={`/${item.slug}/`}
              className="ccemf-card group flex flex-col overflow-hidden rounded-3xl border border-[#e6d3c1] bg-white"
            >
              {item.requiresImage && item.image && (
                <div className="overflow-hidden border-b border-[#f0e1d3] bg-[#fbf4ec]">
                  <img
                    src={item.image}
                    alt={item.imageAlt || item.title}
                    width={item.imageWidth || 840}
                    height={item.imageHeight || 560}
                    loading="lazy"
                    className="aspect-[3/2] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#f6eadf] px-2.5 py-0.5 font-mono text-[10px] font-extrabold uppercase text-[#261811]">
                      {item.type === "transactional" && item.transactionalSubtype
                        ? SUBTYPE_LABELS[item.transactionalSubtype]
                        : "Guía Informativa"}
                    </span>
                    <span className="font-mono text-[10px] text-[#7b5d4d]">{item.readTime}</span>
                  </div>
                  <h2 className="mt-2.5 font-display text-lg font-black leading-snug text-[#261811] group-hover:text-[#c95b32] transition-colors">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[#593e31] line-clamp-3">
                    {item.metaDescription}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#261811]">
                  Leer guía completa →
                </span>
              </div>
            </Link>
          ))}
        </div>

        {totalPages > 1 && (
          <nav
            aria-label="Paginación"
            className="mt-10 flex flex-wrap items-center justify-center gap-2"
          >
            {safePage > 1 && (
              <Link
                href={pageHref(safePage - 1)}
                className="rounded-full border border-[#261811]/20 bg-white px-4 py-2 text-xs font-bold text-[#261811] hover:border-[#261811]"
              >
                ← Anterior
              </Link>
            )}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <Link
                key={p}
                href={pageHref(p)}
                aria-current={p === safePage ? "page" : undefined}
                className={`rounded-full px-4 py-2 text-xs font-extrabold ${
                  p === safePage
                    ? "bg-[#261811] text-[#fbf4ec]"
                    : "border border-[#e6d3c1] bg-white text-[#593e31] hover:border-[#261811]"
                }`}
              >
                {p}
              </Link>
            ))}
            {safePage < totalPages && (
              <Link
                href={pageHref(safePage + 1)}
                className="rounded-full border border-[#261811]/20 bg-white px-4 py-2 text-xs font-bold text-[#261811] hover:border-[#261811]"
              >
                Siguiente →
              </Link>
            )}
          </nav>
        )}
      </div>
    </section>
  );
}
