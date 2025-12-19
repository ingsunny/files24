// lib/slug-map.js

export const slugMap = {
  // English (Canonical Key) : Translated Slug
  de: {
    "pdf-to-img": "pdf-in-bild",
    "img-to-pdf": "bild-zu-pdf",
    // add more tools here
  },
  es: {
    "pdf-to-img": "pdf-a-imagen",
    "img-to-pdf": "imagen-a-pdf",
  },
  // English maps to itself (optional, but good for logic)
  en: {
    "pdf-to-img": "pdf-to-img",
    "img-to-pdf": "img-to-pdf",
  },
};

// Helper to find the "Real" path based on the "Translated" path
export function getCanonicalPath(locale, slug) {
  const mapping = slugMap[locale];
  if (!mapping) return slug; // fallback

  // Reverse lookup: Find the key (pdf-to-img) where value is (pdf-in-bild)
  // Logic: User typed "pdf-in-bild", we need to return "pdf-to-img"
  const canonicalKey = Object.keys(mapping).find(
    (key) => mapping[key] === slug
  );
  return canonicalKey || slug;
}
