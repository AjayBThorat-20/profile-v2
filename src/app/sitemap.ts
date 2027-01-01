import { MetadataRoute } from "next";
import { certificationsData } from "@/constants/about";
import { experienceData } from "@/constants/experience";
import { projectsData } from "@/constants/project";
import { getAllWorkCaseStudies } from "@/lib/work";
import { PORTRAIT_4X3_PATH, PRIMARY_PORTRAIT_PATH } from "@/lib/seo/structured-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ajaythorat.com";
  const abs = (path: string) => `${baseUrl}${path}`;
  const unique = (urls: string[]) => Array.from(new Set(urls));
  const updated = new Date();

  const projectImages = projectsData.flatMap((project) =>
    project.pictures.map((p) => abs(p.picture))
  );
  const certificationImages = certificationsData.map((cert) => abs(cert.image));
  const experienceImages = experienceData.flatMap((exp) =>
    exp.details.map((detail) => abs(detail.picture))
  );
  const profileImages = [
    abs(PRIMARY_PORTRAIT_PATH),
    abs(PORTRAIT_4X3_PATH),
    abs("/Images/Profile/ajay-hero.webp"),
    abs("/Images/Profile/ajay-about.webp"),
  ];

  const devcompass = projectsData.find((p) => p.id === 4);
  const workStudies = getAllWorkCaseStudies();

  return [
    {
      url: baseUrl,
      lastModified: updated,
      images: unique([
        ...profileImages,
        ...certificationImages,
        ...projectImages,
        ...experienceImages,
      ]),
    },
    {
      url: `${baseUrl}/open-source/devcompass`,
      lastModified: updated,
      images: devcompass ? unique(devcompass.pictures.map((p) => abs(p.picture))) : [],
    },
    ...workStudies.map((study) => ({
      url: `${baseUrl}/work/${study.slug}`,
      lastModified: updated,
      images: unique(study.project.pictures.map((p) => abs(p.picture))),
    })),
    ...experienceData.map((exp) => ({
      url: `${baseUrl}/experience/details/${exp.id}`,
      lastModified: updated,
      images: unique(exp.details.map((detail) => abs(detail.picture))),
    })),
  ];
}
