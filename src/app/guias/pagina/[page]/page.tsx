import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticleIndex } from "@/lib/articles";
import { ITEMS_PER_HUB_PAGE, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  const num = Number(page);
  if (!Number.isInteger(num) || num < 2) return {};
  return {
    title: `Guías y Comparativas — Página ${num}`,
    description: `Página ${num} del archivo de guías, comparativas y recetas de freidoras de aire.`,
    alternates: { canonical: `${SITE_URL}/guias/pagina/${num}/` },
    robots: { index: true, follow: true },
  };
}

export default async function GuiasPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const num = Number(page);
  const published = getPublishedArticleIndex();
  const totalPages = Math.max(1, Math.ceil(published.length / ITEMS_PER_HUB_PAGE));
  if (!Number.isInteger(num) || num < 2 || num > totalPages) notFound();

  return (
    <ClusterHubView
      title={`Guías y Comparativas — Página ${num}`}
      subtitle="Explora todas las publicaciones activas sobre freidoras de aire, capacidad en litros, accesorios y recetas."
      badge={`Archivo · Página ${num}`}
      articles={published}
      currentPage={num}
      basePath="/guias"
    />
  );
}
