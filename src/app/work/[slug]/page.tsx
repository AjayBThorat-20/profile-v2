import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaArrowLeft, FaArrowRight, FaBook, FaBoxOpen, FaGithub } from "react-icons/fa";
import {
  DEFAULT_SITE_URL,
  getBreadcrumbStructuredData,
  getDevCompassSoftwareData,
  safeJsonLd,
} from "@/lib/seo/structured-data";
import { getAllWorkCaseStudies, getWorkCaseStudyBySlug } from "@/lib/work";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllWorkCaseStudies().map((entry) => ({ slug: entry.slug }));
}

type Params = { slug: string };

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL;

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getWorkCaseStudyBySlug(slug);
  if (!study) {
    return { title: "Work Case Study | Ajay Thorat" };
  }

  const title = `${study.project.title} — Case Study | Ajay Thorat`;
  const description = study.project.discription.slice(0, 155);

  return {
    title,
    description,
    alternates: {
      canonical: `/work/${study.slug}`,
    },
    openGraph: {
      title,
      description,
      type: "website",
      locale: "en_US",
      url: `${siteUrl}/work/${study.slug}`,
      siteName: "Ajay Thorat",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function WorkCaseStudyPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const study = getWorkCaseStudyBySlug(slug);
  if (!study) {
    notFound();
  }

  const { project, architectureDecisions } = study;
  const isDevCompass = slug === "devcompass";

  const breadcrumbData = getBreadcrumbStructuredData([
    { name: "Home", item: `${siteUrl}/` },
    { name: "Work & Evidence", item: `${siteUrl}/#projects` },
    { name: project.title, item: `${siteUrl}/work/${study.slug}` },
  ]);

  const creativeWorkData = isDevCompass
    ? getDevCompassSoftwareData(siteUrl)
    : {
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        name: project.title,
        description: project.discription,
        url: project.url,
        keywords: project.techStack,
        author: { "@id": `${siteUrl}/#person` },
        image: `${siteUrl}${project.pictures[0]?.picture ?? ""}`,
      };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(creativeWorkData) }}
      />

      <div className="container-custom section pt-28 pb-20">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/#projects"
              className="group inline-flex items-center gap-2 py-2 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground hover:text-primary transition-colors"
            >
              <FaArrowLeft className="w-3 h-3 group-hover:-translate-x-1 transition-transform" />
              <span>Back to Selected Work</span>
            </Link>

            {isDevCompass && (
              <Link
                href="/open-source/devcompass"
                className="font-mono text-xs uppercase tracking-[0.16em] text-primary hover:underline underline-offset-4"
              >
                Open-Source Deep Dive →
              </Link>
            )}
          </div>

          <header className="space-y-6 border-b border-border pb-10">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-primary">
              <span>{project.kind}</span>
              <span className="text-muted-foreground">· Case Study</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-foreground">
              {project.title}
            </h1>

            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-3xl">
              {project.discription}
            </p>

            <ul
              className="flex flex-wrap gap-1.5"
              aria-label={`${project.title} tech stack`}
            >
              {project.techStack.split(", ").map((tech) => (
                <li
                  key={tech}
                  className="border border-border bg-card/70 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wide text-muted-foreground"
                >
                  {tech}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary group"
              >
                <FaGithub className="w-4 h-4" />
                <span>GitHub Repository</span>
                <FaArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </a>

              {project.docsUrl && (
                <a
                  href={project.docsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <FaBook className="w-4 h-4" />
                  <span>Documentation</span>
                </a>
              )}

              {isDevCompass && (
                <a
                  href="https://www.npmjs.com/package/devcompass"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <FaBoxOpen className="w-4 h-4" />
                  <span>npm Registry</span>
                </a>
              )}
            </div>
          </header>

          {architectureDecisions.length > 0 && (
            <section
              aria-labelledby="case-study-decisions"
              className="space-y-6"
            >
              <h2 id="case-study-decisions" className="eyebrow">
                Engineering Decisions &amp; Implementation
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {architectureDecisions.map((decision, idx) => (
                  <article
                    key={decision.title}
                    className="panel p-6 md:p-7 space-y-3"
                  >
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">
                      {String(idx + 1).padStart(2, "0")}
                    </p>
                    <h3 className="text-xl font-black text-foreground">
                      {decision.title}
                    </h3>
                    <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                      {decision.detail}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          )}

          <section aria-labelledby="case-study-gallery" className="space-y-6">
            <h2 id="case-study-gallery" className="eyebrow">
              Captured Screens ({project.pictures.length})
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {project.pictures.map((pic, i) => (
                <figure key={pic.id} className="panel overflow-hidden">
                  <div className="relative aspect-16/10 bg-muted">
                    <Image
                      src={pic.picture}
                      alt={`${project.title} screenshot ${i + 1} — Ajay Thorat`}
                      fill
                      sizes="(min-width: 768px) 480px, calc(100vw - 3rem)"
                      className="object-contain p-3"
                    />
                  </div>
                </figure>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
