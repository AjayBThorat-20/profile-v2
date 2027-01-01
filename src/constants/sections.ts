// Shared site chapters for The Living Engineering Observatory, consumed by
// the persistent navbar, menu overlay, chapter rail, and footer navigation.
export interface SiteSection {
  id: string;
  index: string;
  label: string;
  href: string;
  chapterTitle: string;
}

export const siteSections: SiteSection[] = [
  {
    id: "home",
    index: "00",
    label: "Signal",
    href: "/#home",
    chapterTitle: "00 · Signal",
  },
  {
    id: "about",
    index: "01",
    label: "About & Architecture",
    href: "/#about",
    chapterTitle: "01 · Architecture",
  },
  {
    id: "connections",
    index: "02",
    label: "Connections & Stack",
    href: "/#connections",
    chapterTitle: "02 · Connections",
  },
  {
    id: "intelligence",
    index: "03",
    label: "Intelligence · DevCompass",
    href: "/#intelligence",
    chapterTitle: "03 · Intelligence",
  },
  {
    id: "projects",
    index: "04",
    label: "Work & Notes",
    href: "/#projects",
    chapterTitle: "04 · Evidence",
  },
  {
    id: "contact",
    index: "05",
    label: "Horizon & Contact",
    href: "/#contact",
    chapterTitle: "05 · Horizon",
  },
];

export const siteSectionIds = siteSections.map((s) => s.id);
