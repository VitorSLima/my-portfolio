import type { Metadata } from "next";
import { notFound } from "next/navigation";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ProjectDetail from "@/components/ProjectDetail";
import { getProject, projects } from "@/lib/data";
import { siteConfig } from "@/lib/site";
import { translations } from "@/lib/translations";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

// Só os slugs conhecidos existem; qualquer outro dá 404
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) return {};

  const text = translations.pt.projects[project.slug];
  const pageTitle = `${text.title} | ${siteConfig.name}`;

  return {
    title: pageTitle,
    description: text.description,
    keywords: project.techs,
    authors: [{ name: siteConfig.name }],
    alternates: {
      canonical: `/projetos/${slug}`,
    },
    openGraph: {
      title: pageTitle,
      description: text.description,
      type: "website",
      locale: "pt_BR",
      alternateLocale: ["en_US"],
      url: `/projetos/${slug}`,
      images: [
        {
          url: project.cover,
          width: 1200,
          height: 630,
          alt: text.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: text.description,
      images: [project.cover],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const text = translations.pt.projects[project.slug];
  const projectPageUrl = `${siteConfig.siteUrl}/projetos/${project.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: text.title,
        description: text.description,
        applicationCategory: "WebApplication",
        operatingSystem: "Web",
        url: project.url,
        image: `${siteConfig.siteUrl}${project.cover}`,
        author: {
          "@type": "Person",
          name: siteConfig.name,
          url: siteConfig.siteUrl,
        },
        keywords: project.techs.join(", "),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteConfig.siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: text.title,
            item: projectPageUrl,
          },
        ],
      },
    ],
  };

  return (
    <div className="relative min-h-screen" style={{ backgroundColor: '#0A0C11' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main id="main-content" className="pb-20 pt-28">
        <ProjectDetail slug={project.slug} />
      </main>
      <Footer />
    </div>
  );
}
