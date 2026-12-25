import type { Metadata } from "next";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Guías y Comparativas de Freidoras de Aire",
  description: `Explora todas las guías, análisis de modelos, comparativas y recetas publicadas en ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/guias/` },
};

export default function GuiasPage() {
  const published = getPublishedArticleIndex();
  return (
    <ClusterHubView
      title="Todas las Guías y Comparativas"
      subtitle="Análisis reales de freidoras de aire Cosori, Ninja, Philips, Cecotec, Xiaomi y Moulinex, accesorios por medidas, recetas tendencia y guías de limpieza y consumo."
      badge="Archivo Editorial Activo"
      articles={published}
      currentPage={1}
      basePath="/guias"
    />
  );
}
