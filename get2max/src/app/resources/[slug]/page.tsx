import { JsonLd } from "@/components/json-ld";
import { absoluteUrl } from "@/lib/seo";
import { ResourceDetail } from "@/components/learning";
import { resources } from "@/lib/data";
import { notFound } from "next/navigation";
export const dynamicParams = false;
export function generateStaticParams() {
  return resources.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return {
    title:
      resources.find((r) => r.slug === slug)?.title || "Resource not found",
  };
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resource = resources.find((r) => r.slug === slug);
  if (!resource) notFound();
  return (
    <>
      <JsonLd
        data={{
          "@type":
            resource.format === "Text" ? "Article" : resource.format + "Object",
          name: resource.title,
          description: resource.description,
          url: absoluteUrl(`/resources/${slug}`),
          inLanguage: "en",
          ...(resource.mediaUrl
            ? { contentUrl: absoluteUrl(resource.mediaUrl) }
            : {
                headline: resource.title,
                image: absoluteUrl(resource.thumbnail),
              }),
        }}
      />
      <ResourceDetail slug={slug} />
    </>
  );
}
