import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticlesByCluster } from "@/lib/articles";
import { getClusterById, ITEMS_PER_HUB_PAGE, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}): Promise<Metadata> {
  const { cluster: clusterId, page } = await params;
  const cluster = getClusterById(clusterId);
  const num = Number(page);
  if (!cluster || !Number.isInteger(num) || num < 2) return {};
  return {
    title: `${cluster.shortName} — Página ${num}`,
    description: `${cluster.seoDescription} (Página ${num}).`,
    alternates: { canonical: `${SITE_URL}/categoria/${cluster.id}/pagina/${num}/` },
    robots: { index: true, follow: true },
  };
}

export default async function ClusterPaginatedPage({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}) {
  const { cluster: clusterId, page } = await params;
  const cluster = getClusterById(clusterId);
  const num = Number(page);
  if (!cluster) notFound();

  const articles = getPublishedArticlesByCluster(cluster.id);
  const totalPages = Math.max(1, Math.ceil(articles.length / ITEMS_PER_HUB_PAGE));
  if (!Number.isInteger(num) || num < 2 || num > totalPages) notFound();

  return (
    <ClusterHubView
      title={`${cluster.icon} ${cluster.name} — Página ${num}`}
      subtitle={cluster.description}
      badge={cluster.badge}
      articles={articles}
      currentPage={num}
      basePath={`/categoria/${cluster.id}`}
    />
  );
}
