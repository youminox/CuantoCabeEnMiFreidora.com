import Link from "next/link";
import ReadingProgress from "@/components/ReadingProgress";
import AmazonLiveComparisonBlock from "@/components/AmazonLiveComparisonBlock";
import { getClusterById, LEGAL_OWNER, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS, type ArticleCardDTO, type ArticleData, type ArticleTable } from "@/lib/types";

const STATIC_PRICE_HEADER_RE =
  /^(rango\s+de\s+precio(\s+habitual)?|precio\s*(orientativo|habitual|aprox\.?|medio|estimado)?)$/i;

function sanitizeStaticPriceColumns(table: ArticleTable): ArticleTable {
  const keepIndices: number[] = [];
  table.headers.forEach((h, idx) => {
    if (!STATIC_PRICE_HEADER_RE.test(h.trim())) {
      keepIndices.push(idx);
    }
  });
  if (keepIndices.length === table.headers.length || keepIndices.length === 0) {
    return table;
  }
  return {
    ...table,
    headers: keepIndices.map((i) => table.headers[i]),
    rows: table.rows.map((row) => keepIndices.map((i) => row[i] ?? "")),
  };
}

function slugifyId(text: string, idx: number): string {
  const base = text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
  return base || `seccion-${idx + 1}`;
}

export default function ArticleLayout({
  article,
  related,
  isPublished,
}: {
  article: ArticleData;
  related: ArticleCardDTO[];
  isPublished: boolean;
}) {
  const cluster = getClusterById(article.cluster);
  const showImage = Boolean(article.type === "transactional" && article.requiresImage && article.image);

  const tocItems: { id: string; label: string }[] = [];
  if (article.comparisonTable?.rows?.length) {
    tocItems.push({ id: "tabla-comparativa", label: "Tabla comparativa rápida" });
  }
  if (article.products && article.products.length > 0) {
    tocItems.push({
      id: "modelos-analizados",
      label:
        article.type === "transactional"
          ? article.transactionalSubtype === "single-product"
            ? "Análisis del modelo y alternativas"
            : "Modelos recomendados en Amazon"
          : "Freidoras y accesorios recomendados",
    });
  }
  article.sections.forEach((sec, idx) => {
    tocItems.push({ id: sec.id || slugifyId(sec.heading, idx), label: sec.heading });
  });
  if (article.faqs?.length) {
    tocItems.push({ id: "preguntas-frecuentes", label: "Preguntas frecuentes" });
  }

  const canonicalUrl = `${SITE_URL}/${article.slug}/`;
  const schemaGraph: Record<string, unknown>[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
        ...(cluster
          ? [
              {
                "@type": "ListItem",
                position: 2,
                name: cluster.shortName,
                item: `${SITE_URL}/categoria/${cluster.id}/`,
              },
              { "@type": "ListItem", position: 3, name: article.title, item: canonicalUrl },
            ]
          : [{ "@type": "ListItem", position: 2, name: article.title, item: canonicalUrl }]),
      ],
    },
    {
      "@type": "Article",
      headline: article.title,
      description: article.metaDescription,
      inLanguage: "es",
      datePublished: article.publishedAt || article.releaseAt,
      dateModified: article.updatedAt || article.releaseAt,
      mainEntityOfPage: canonicalUrl,
      ...(showImage && article.image ? { image: [`${SITE_URL}${article.image}`] } : {}),
      author: {
        "@type": "Person",
        name: LEGAL_OWNER.name,
        alternateName: "Charlie Lingan",
        url: `${SITE_URL}/carlos-eden-lingan-borja/`,
      },
      publisher: {
        "@type": "Organization",
        name: SITE_NAME,
        url: `${SITE_URL}/`,
      },
    },
  ];

  if (
    article.type === "transactional" &&
    article.products &&
    article.products.length > 1 &&
    (article.transactionalSubtype === "top-ranking" ||
      article.transactionalSubtype === "product-type" ||
      article.transactionalSubtype === "brand" ||
      article.transactionalSubtype === "vs-comparison")
  ) {
    schemaGraph.push({
      "@type": "ItemList",
      name: article.title,
      itemListOrder: "https://schema.org/ItemListOrderDescending",
      numberOfItems: article.products.length,
      itemListElement: article.products.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.name,
      })),
    });
  }

  return (
    <>
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({ "@context": "https://schema.org", "@graph": schemaGraph }),
        }}
      />

      <article className="pb-16">
        <header className="border-b border-[#261811]/10 bg-[#efb98b]/55 pt-8 pb-10 sm:pt-12 sm:pb-14">
          <div className="wrap">
            <nav aria-label="Migas de pan" className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#593e31]">
              <Link href="/" className="hover:text-[#261811]">
                Inicio
              </Link>
              <span>/</span>
              {cluster && (
                <>
                  <Link href={`/categoria/${cluster.id}/`} className="hover:text-[#261811]">
                    {cluster.shortName}
                  </Link>
                  <span>/</span>
                </>
              )}
              <span className="text-[#261811] line-clamp-1">{article.title}</span>
            </nav>

            <div className={`mt-6 grid gap-8 ${showImage ? "lg:grid-cols-12 lg:items-center" : "max-w-4xl"}`}>
              <div className={showImage ? "min-w-0 lg:col-span-7" : ""}>
                <div className="flex flex-wrap items-center gap-2">
                  {cluster && (
                    <Link
                      href={`/categoria/${cluster.id}/`}
                      className="rounded-full bg-[#261811] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#efb98b]"
                    >
                      {cluster.icon} {cluster.shortName}
                    </Link>
                  )}
                  {article.type === "transactional" && article.transactionalSubtype ? (
                    <span className="rounded-full bg-white px-3 py-1 text-[11px] font-extrabold text-[#261811]">
                      {SUBTYPE_LABELS[article.transactionalSubtype]}
                    </span>
                  ) : (
                    <span className="rounded-full bg-white px-3 py-1 text-[11px] font-extrabold text-[#261811]">
                      Guía Práctica
                    </span>
                  )}
                  <span className="font-mono text-[11px] font-bold text-[#593e31]">
                    {article.readTime} · {article.releaseAt}
                  </span>
                  {!isPublished && (
                    <span className="rounded-full bg-amber-900 px-2.5 py-0.5 font-mono text-[10px] font-bold text-amber-100">
                      Programado ({article.releaseAt})
                    </span>
                  )}
                </div>

                <h1 className="mt-4 font-display text-3xl font-black leading-[1.08] tracking-tight text-[#261811] sm:text-5xl">
                  {article.title}
                </h1>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4f3428]">
                  {article.metaDescription}
                </p>

                {article.airFryerSpecBadge && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {article.airFryerSpecBadge.capacityLiters && (
                      <span className="rounded-full border border-[#261811]/15 bg-white/80 px-3 py-1 font-mono text-[11px] font-bold text-[#261811]">
                        Capacidad: {article.airFryerSpecBadge.capacityLiters}
                      </span>
                    )}
                    {article.airFryerSpecBadge.basketDimensionsCm && (
                      <span className="rounded-full border border-[#261811]/15 bg-white/80 px-3 py-1 font-mono text-[11px] font-bold text-[#261811]">
                        Cesta: {article.airFryerSpecBadge.basketDimensionsCm}
                      </span>
                    )}
                    {article.airFryerSpecBadge.portionsOrFit && (
                      <span className="rounded-full border border-[#261811]/15 bg-white/80 px-3 py-1 font-mono text-[11px] font-bold text-[#261811]">
                        Raciones: {article.airFryerSpecBadge.portionsOrFit}
                      </span>
                    )}
                    {article.airFryerSpecBadge.powerAndTemp && (
                      <span className="rounded-full border border-[#261811]/15 bg-white/80 px-3 py-1 font-mono text-[11px] font-bold text-[#261811]">
                        Potencia: {article.airFryerSpecBadge.powerAndTemp}
                      </span>
                    )}
                  </div>
                )}

                <p className="mt-5 rounded-2xl border border-[#261811]/10 bg-white/65 px-4 py-2.5 text-[11px] leading-relaxed text-[#593e31]">
                  <strong>Transparencia editorial:</strong> Como Afiliado de Amazon, CuantoCabeEnMiFreidora.com puede percibir una comisión por compras cualificadas realizadas mediante enlaces verificados hacia Amazon España y Amazon USA/Latinoamérica, sin coste adicional para ti.{" "}
                  <Link href="/aviso-afiliados-amazon/" className="underline font-bold text-[#261811]">
                    Ver aviso
                  </Link>
                  .
                </p>
              </div>

              {showImage && article.image && (
                <div className="min-w-0 lg:col-span-5">
                  <div className="overflow-hidden rounded-[2rem] border-4 border-white bg-white shadow-xl">
                    <img
                      src={article.image}
                      alt={article.imageAlt || article.title}
                      width={article.imageWidth || 840}
                      height={article.imageHeight || 560}
                      className="h-auto w-full object-cover"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="wrap mt-10 grid gap-10 lg:grid-cols-12">
          <div className="min-w-0 space-y-10 lg:col-span-8">
            <section className="rounded-[2rem] border-2 border-[#261811] bg-white p-6 sm:p-7 shadow-sm">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#efb98b] text-sm font-black text-[#261811]">
                  🍟
                </span>
                <p className="font-display text-xs font-black uppercase tracking-wider text-[#261811]">
                  {article.type === "transactional" ? "Veredicto Rápido y Puntos Clave" : "Respuesta Directa Verificada"}
                </p>
              </div>
              <p className="mt-3 text-base font-medium leading-relaxed text-[#261811]">
                {article.directAnswer}
              </p>
              {article.verdictBullets && article.verdictBullets.length > 0 && (
                <ul className="mt-4 space-y-2 border-t border-[#f0e1d3] pt-4 text-sm text-[#3d281e]">
                  {article.verdictBullets.map((b) => (
                    <li key={b} className="flex gap-2">
                      <span className="font-black text-[#4d6b53]">✓</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
              {article.airFryerSpecBadge?.keyAlert && (
                <div className="mt-4 rounded-2xl bg-[#fbf4ec] px-4 py-3 text-xs font-semibold text-[#593e31]">
                  <strong className="text-[#261811]">Consejo de capacidad:</strong> {article.airFryerSpecBadge.keyAlert}
                </div>
              )}
            </section>

            {tocItems.length > 0 && (
              <details className="rounded-3xl border border-[#e6d3c1] bg-white p-5 lg:hidden">
                <summary className="cursor-pointer font-display text-sm font-black text-[#261811]">
                  Índice de contenidos ({tocItems.length} secciones)
                </summary>
                <ol className="mt-3 space-y-2 text-xs font-semibold text-[#593e31]">
                  {tocItems.map((item, idx) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`} className="hover:text-[#261811] hover:underline">
                        {idx + 1}. {item.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </details>
            )}

            {article.comparisonTable && article.comparisonTable.rows.length > 0 && (() => {
              const cleanTable = sanitizeStaticPriceColumns(article.comparisonTable);
              return (
                <section id="tabla-comparativa" className="scroll-mt-24">
                  <h2 className="font-display text-2xl font-black tracking-tight text-[#261811] sm:text-3xl">
                    {cleanTable.caption || "Tabla Comparativa Técnica"}
                  </h2>
                  <div className="mt-4 ccemf-table-wrap">
                    <table className="ccemf-table">
                      <thead>
                        <tr>
                          {cleanTable.headers.map((h) => (
                            <th key={h}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {cleanTable.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td key={cIdx} className={cIdx === 0 ? "font-bold text-[#261811]" : ""}>
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              );
            })()}

            {article.products && article.products.length > 0 && (
              <AmazonLiveComparisonBlock
                products={article.products}
                heading={
                  article.type === "transactional"
                    ? article.transactionalSubtype === "single-product"
                      ? "Análisis Detallado del Modelo y Alternativas Reales"
                      : "Modelos Analizados y Recomendados en Amazon"
                    : "Freidoras y Accesorios Verificados Recomendados"
                }
              />
            )}

            {article.sections.map((sec, idx) => {
              const secId = sec.id || slugifyId(sec.heading, idx);
              return (
                <section key={secId} id={secId} className="scroll-mt-24 space-y-4">
                  {sec.level === 3 ? (
                    <h3 className="font-display text-xl font-black tracking-tight text-[#261811] sm:text-2xl">
                      {sec.heading}
                    </h3>
                  ) : (
                    <h2 className="font-display text-2xl font-black tracking-tight text-[#261811] sm:text-3xl">
                      {sec.heading}
                    </h2>
                  )}

                  {sec.paragraphs?.map((para, pIdx) => (
                    <p key={pIdx} className="text-[15px] leading-relaxed text-[#3d291f]">
                      {para}
                    </p>
                  ))}

                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul className="space-y-2.5 rounded-2xl border border-[#e6d3c1] bg-white p-5 text-sm text-[#3d281e]">
                      {sec.bullets.map((b) => (
                        <li key={b} className="flex gap-2.5">
                          <span className="font-black text-[#c95b32]">•</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.callout && (
                    <div className="rounded-2xl border-l-4 border-[#4d6b53] bg-[#f6eadf] p-4 sm:p-5">
                      <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#4d6b53]">
                        {sec.callout.label}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#261811]">
                        {sec.callout.text}
                      </p>
                    </div>
                  )}

                  {sec.table && sec.table.rows.length > 0 && (() => {
                    const cleanSecTable = sanitizeStaticPriceColumns(sec.table);
                    return (
                      <div className="ccemf-table-wrap">
                        <table className="ccemf-table">
                          {cleanSecTable.caption && (
                            <caption className="px-4 py-2 text-left text-xs font-bold text-[#593e31]">
                              {cleanSecTable.caption}
                            </caption>
                          )}
                          <thead>
                            <tr>
                              {cleanSecTable.headers.map((h) => (
                                <th key={h}>{h}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {cleanSecTable.rows.map((row, rIdx) => (
                              <tr key={rIdx}>
                                {row.map((cell, cIdx) => (
                                  <td key={cIdx} className={cIdx === 0 ? "font-bold text-[#261811]" : ""}>
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    );
                  })()}
                </section>
              );
            })}

            {article.faqs && article.faqs.length > 0 && (
              <section id="preguntas-frecuentes" className="scroll-mt-24">
                <h2 className="font-display text-2xl font-black tracking-tight text-[#261811] sm:text-3xl">
                  Preguntas Frecuentes
                </h2>
                <div className="mt-4 space-y-3">
                  {article.faqs.map((faq) => (
                    <details
                      key={faq.question}
                      className="group rounded-2xl border border-[#e6d3c1] bg-white p-5 open:border-[#261811]"
                    >
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-extrabold text-[#261811]">
                        <span>{faq.question}</span>
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#fbf4ec] font-mono text-sm font-black text-[#261811] transition-transform group-open:rotate-45">
                          +
                        </span>
                      </summary>
                      <p className="mt-3 text-sm leading-relaxed text-[#4f3428]">
                        {faq.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            <section className="rounded-3xl border border-[#e6d3c1] bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#c95b32]">
                    Revisión Editorial y Metodología
                  </p>
                  <p className="mt-1 font-display text-lg font-black text-[#261811]">
                    Equipo de {SITE_NAME} · Dirigido por{" "}
                    <Link href="/carlos-eden-lingan-borja/" className="underline hover:text-[#c95b32]">
                      {LEGAL_OWNER.name}
                    </Link>
                  </p>
                </div>
                <Link
                  href="/calculadora/"
                  className="rounded-full bg-[#261811] px-4 py-2 text-xs font-extrabold text-[#fbf4ec] hover:bg-[#3d281e]"
                >
                  Abrir Calculadora 3 en 1 →
                </Link>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#593e31]">
                Contrastamos fichas técnicas oficiales de fabricantes (litros útiles, medidas internas de cesta en centímetros, vatios reales, rango de temperatura y recubrimientos libres de PFOA/PFAS) junto a pruebas prácticas de porciones y reseñas verificadas en Amazon España y USA/Latinoamérica.{" "}
                <Link href="/sobre-nosotros/" className="font-bold underline text-[#261811]">
                  Consulta nuestra metodología completa
                </Link>
                .
              </p>
            </section>
          </div>

          <aside className="min-w-0 space-y-6 lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              {tocItems.length > 0 && (
                <div className="hidden rounded-3xl border border-[#e6d3c1] bg-white p-5 lg:block">
                  <p className="font-display text-xs font-black uppercase tracking-wider text-[#c95b32]">
                    En esta guía
                  </p>
                  <ol className="mt-3 space-y-2 text-xs font-semibold text-[#593e31]">
                    {tocItems.map((item, idx) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className="block rounded-lg px-2 py-1 hover:bg-[#fbf4ec] hover:text-[#261811] transition-colors"
                        >
                          {idx + 1}. {item.label}
                        </a>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              <div className="rounded-3xl bg-[#261811] p-6 text-[#fbf4ec]">
                <span className="font-script-note text-2xl font-bold text-[#efb98b]">
                  acierta al primer intento
                </span>
                <h3 className="mt-1 font-display text-xl font-black text-white">
                  Calcula cuántos litros y minutos necesitas
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#e6d3c1]/90">
                  Indica cuántas personas sois, qué alimentos cocinas, convierte recetas de horno tradicional y calcula el gasto eléctrico real en kWh.
                </p>
                <Link
                  href="/calculadora/"
                  className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-[#efb98b] px-4 py-2.5 text-xs font-extrabold text-[#261811] hover:bg-white transition-colors"
                >
                  Ir a la Calculadora 3 en 1 →
                </Link>
              </div>

              {related.length > 0 && (
                <div className="rounded-3xl border border-[#e6d3c1] bg-white p-5">
                  <p className="font-display text-xs font-black uppercase tracking-wider text-[#261811]">
                    Guías y Rankings Relacionados
                  </p>
                  <ul className="mt-3 space-y-3">
                    {related.map((rel) => (
                      <li key={rel.slug} className="border-t border-[#f0e1d3] pt-3 first:border-0 first:pt-0">
                        <Link href={`/${rel.slug}/`} className="group block">
                          <span className="font-mono text-[10px] font-bold uppercase text-[#c95b32]">
                            {rel.type === "transactional" && rel.transactionalSubtype
                              ? SUBTYPE_LABELS[rel.transactionalSubtype]
                              : "Guía Informativa"}
                          </span>
                          <p className="mt-0.5 font-display text-sm font-extrabold leading-snug text-[#261811] group-hover:text-[#c95b32] transition-colors">
                            {rel.title}
                          </p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </aside>
        </div>
      </article>
    </>
  );
}
