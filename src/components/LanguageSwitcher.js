"use client"; // This must be a Client Component

import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";

export default function LanguageSwitcher() {
  const pathname = usePathname(); // e.g., "/de/pdf-to-img" or "/pdf-to-img"
  const router = useRouter();

  // Helper to construct the new path
  const getSwitchLink = (targetLocale) => {
    // 1. Split path into segments
    // Example: "/de/pdf-to-img" -> ["", "de", "pdf-to-img"]
    // Example: "/pdf-to-img" -> ["", "pdf-to-img"]
    const segments = pathname.split("/");

    // 2. Check if the first segment is a known locale (de, es, fr, etc.)
    // (Update this list as you add more languages)
    const knownLocales = ["de", "es", "fr", "jp"];
    const currentIsLocale = knownLocales.includes(segments[1]);

    // 3. Remove the current locale from segments if it exists
    if (currentIsLocale) {
      segments.splice(1, 1); // Remove the language part
    }

    // Now 'segments' is just the clean path (e.g., ["", "pdf-to-img"])

    // 4. Construct the new URL
    if (targetLocale === "en") {
      // If switching to English, we want CLEAN URLs (no /en prefix)
      // Join segments back together. If it's just "", make it "/"
      const cleanPath = segments.join("/") || "/";
      return cleanPath;
    } else {
      // If switching to German/Others, inject the locale
      // ["", "pdf-to-img"] becomes "/de/pdf-to-img"
      return `/${targetLocale}${segments.join("/")}`;
    }
  };

  return (
    <div className="flex gap-4 text-sm font-bold">
      {/* Switch to English */}
      <Link href={getSwitchLink("en")} className="hover:text-blue-600">
        🇬🇧 English
      </Link>

      {/* Switch to German */}
      <Link href={getSwitchLink("de")} className="hover:text-blue-600">
        🇩🇪 Deutsch
      </Link>
    </div>
  );
}
