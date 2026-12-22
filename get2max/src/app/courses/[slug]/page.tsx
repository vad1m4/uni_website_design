import { JsonLd } from "@/components/json-ld";
import { absoluteUrl } from "@/lib/seo";
import { Suspense } from "react";
import { CourseDetail } from "@/components/learning";
import { Loading } from "@/components/ui";
import { courses } from "@/lib/data";
import { notFound } from "next/navigation";
export const dynamicParams = false;
export function generateStaticParams() {
  return courses.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return {
    title: courses.find((c) => c.slug === slug)?.title || "Course not found",
  };
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = courses.find((c) => c.slug === slug);
  if (!course) notFound();
  return (
    <>
      <JsonLd
        data={{
          "@type": "Course",
          name: course.title,
          description: course.description,
          url: absoluteUrl(`/courses/${slug}`),
          inLanguage: "en",
          educationalLevel: course.difficulty,
          provider: {
            "@type": "Organization",
            name: "get2max",
            url: absoluteUrl("/"),
          },
        }}
      />
      <Suspense fallback={<Loading />}>
        <CourseDetail slug={slug} />
      </Suspense>
    </>
  );
}
