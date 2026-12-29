import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Contact from "@/components/common/Contact";
import ProjectDetails from "@/components/projects/detail/ProjectDetails";
import { projects } from "@/components/projects/detail/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(projects).map((slug) => ({ slug }));
}

function getProject(slug: string) {
  if (!Object.hasOwn(projects, slug)) notFound();
  return projects[slug as keyof typeof projects];
}

const origin = "https://www.alchemylandbase.com";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  const url = `${origin}/projects/${slug}`;
  return {
    title: project.fullName,
    description: project.description,
    alternates: { canonical: url },
    openGraph: {
      title: project.fullName,
      description: project.description,
      siteName: "Alchemy Landbase",
      type: "website",
      url,
      images: [{ url: origin + project.image, alt: project.fullName }],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      ["Home", "/"],
      ["Projects", "/projects"],
      [project.fullName, `/projects/${slug}`],
    ].map(([name, path], index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: origin + path,
    })),
  };

  return (
    <>
      <ProjectDetails key={slug} project={project} />
      <Contact key={`contact-${slug}`} project={project.fullName} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
    </>
  );
}
