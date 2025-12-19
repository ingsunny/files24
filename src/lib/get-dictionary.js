// lib/get-dictionary.js
import "server-only";

// We define our locales here.
// When you add Spanish later, add: es: () => import('@/dictionaries/es.json')...
const dictionaries = {
  en: () => import("@/dictionaries/en.json").then((module) => module.default),
  de: () => import("@/dictionaries/de.json").then((m) => m.default),
  //   es: () => import("@/dictionaries/es.json").then((m) => m.default),
  //   fr: () => import("@/dictionaries/fr.json").then((m) => m.default),
  //   it: () => import("@/dictionaries/it.json").then((m) => m.default),
  //   pt: () => import("@/dictionaries/pt.json").then((m) => m.default),
};

export const getDictionary = async (locale) => {
  // If the requested locale doesn't exist, fall back to English
  return dictionaries[locale] ? dictionaries[locale]() : dictionaries["en"]();
};
