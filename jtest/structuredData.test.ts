import {
  getBreadcrumbStructuredData,
  getDevCompassSoftwareData,
  getFaqStructuredData,
  getPersonStructuredData,
  getPortfolioFaqItems,
  getProfilePageStructuredData,
  getProjectsListStructuredData,
  getWebsiteStructuredData,
  safeJsonLd,
} from "@/lib/seo/structured-data";

describe("structured data builders", () => {
  const siteUrl = "https://ajaythorat.com";

  it("builds valid Person, WebSite, and ProfilePage schemas referencing @id", () => {
    const person = getPersonStructuredData(siteUrl, "Ajay Thorat portfolio");
    const website = getWebsiteStructuredData(siteUrl);
    const profile = getProfilePageStructuredData(siteUrl, "Ajay Thorat");

    expect(person["@type"]).toBe("Person");
    expect(person["@id"]).toBe(`${siteUrl}/#person`);
    expect(website.author["@id"]).toBe(`${siteUrl}/#person`);
    expect(profile.mainEntity["@id"]).toBe(`${siteUrl}/#person`);
  });

  it("builds factual SoftwareApplication schema for DevCompass without fabricated reviews", () => {
    const software = getDevCompassSoftwareData(siteUrl);
    expect(software["@type"]).toBe("SoftwareApplication");
    expect(software.name).toBe("DevCompass");
    expect(software.softwareVersion).toBe("7.0.0");
    expect(software.codeRepository).toBe("https://github.com/AjayBThorat-20/devcompass");
    expect(software.downloadUrl).toBe("https://www.npmjs.com/package/devcompass");
    expect("aggregateRating" in software).toBe(false);
  });

  it("builds BreadcrumbList, FAQPage, and ItemList without any Syncline reference", () => {
    const faq = getFaqStructuredData();
    const visibleFaqItems = getPortfolioFaqItems();
    const list = getProjectsListStructuredData(siteUrl);
    const crumbs = getBreadcrumbStructuredData([
      { name: "Home", item: `${siteUrl}/` },
      { name: "DevCompass", item: `${siteUrl}/open-source/devcompass` },
    ]);

    expect(faq.mainEntity.length).toBeGreaterThan(3);
    expect(faq.mainEntity).toHaveLength(visibleFaqItems.length);
    visibleFaqItems.forEach((item, idx) => {
      expect(faq.mainEntity[idx].name).toBe(item.question);
      expect(faq.mainEntity[idx].acceptedAnswer.text).toBe(item.answer);
    });
    expect(list.itemListElement).toHaveLength(4);
    expect(crumbs.itemListElement).toHaveLength(2);

    const combined = safeJsonLd({ faq, list, crumbs });
    expect(combined.toLowerCase()).not.toContain("syncline");
    expect(combined).not.toContain("<");
  });
});
