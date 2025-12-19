// app/sitemap.js

export default async function sitemap() {
  const baseUrl = "http://localhost:3000";

  // 1. Your supported languages
  const languages = ["en", "de"];

  // 2. Your 20 Tools (Slugs)
  // In the future, you can fetch this from a database/array
  const routes = [
    "", // Homepage
    "/pdf-to-img",
    "/img-to-pdf",
    "/compress-pdf",
    // ... add all 20 tools here
  ];

  // 3. Generate the huge list of URLs
  const sitemapEntries = [];

  routes.forEach((route) => {
    languages.forEach((lang) => {
      // Logic:
      // English -> https://site.com/pdf-to-img
      // German  -> https://site.com/de/pdf-to-img

      const url =
        lang === "en" ? `${baseUrl}${route}` : `${baseUrl}/${lang}${route}`;

      sitemapEntries.push({
        url: url,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: route === "" ? 1.0 : 0.8, // Homepage is priority 1
      });
    });
  });

  return sitemapEntries;
}
