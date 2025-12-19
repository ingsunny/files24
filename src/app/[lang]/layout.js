import { Inter } from "next/font/google";
import Link from "next/link";
import { getDictionary } from "../../lib/get-dictionary";
import "../globals.css";
import LanguageSwitcher from "../../components/LanguageSwitcher";
import { Mountain, ChevronDown, Menu, X } from "lucide-react"; // Using a placeholder logo icon
import { NAV_CONFIG } from "@/config/site";

const inter = Inter({ subsets: ["latin"] });

export async function generateStaticParams() {
  // Add all your supported languages here for SSG
  return [{ lang: "en" }, { lang: "de" }];
}

export async function generateMetadata({ params }) {
  const { lang } = await params;

  const baseUrl = "https://your-site.com";
  const canonicalUrl = lang === "en" ? baseUrl : `${baseUrl}/${lang}`;

  return {
    title: "FlexiTools - Master Your Documents",
    description: "The fastest global tools to convert and edit PDFs.",
    alternates: {
      canonical: canonicalUrl,
    },
  };
}

export default async function RootLayout({ children, params }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  // Clean URL logic
  const p = lang === "en" ? "" : `/${lang}`;

  return (
    <html lang={lang} className="h-full scroll-smooth">
      <body
        className={`${inter.className} flex flex-col min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-50 antialiased`}
      >
        <header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md">
          <div className="container mx-auto px-4 h-16 flex items-center justify-between">
            {/* --- BRAND LOGO --- */}
            <Link
              href={p || "/"}
              className="flex items-center gap-2 font-bold text-xl tracking-tight hover:opacity-80 transition-opacity"
            >
              <Mountain className="w-6 h-6 text-blue-600 dark:text-blue-500" />
              <span>FlexiTools</span>
            </Link>

            {/* --- DESKTOP NAVIGATION (Dynamic Categories) --- */}
            <nav className="hidden md:flex items-center gap-1">
              {NAV_CONFIG.map((category) => (
                <div key={category.id} className="relative group">
                  {/* Category Trigger Button */}
                  <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors rounded-md hover:bg-slate-100 dark:hover:bg-slate-800/50">
                    <category.icon className="w-4 h-4" />
                    <span>
                      {dict.navigation.menu_categories[category.id].label}
                    </span>
                    <ChevronDown className="w-3 h-3 transition-transform group-hover:rotate-180" />
                  </button>

                  {/* Dropdown Menu (Shadcn Style) */}
                  <div className="absolute top-full left-0 pt-2 w-64 opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-200 ease-out">
                    <div className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl p-2 overflow-hidden">
                      <div className="grid gap-1">
                        {category.items.map((item) => {
                          // Get text from JSON using keys
                          const itemData =
                            dict.navigation.menu_categories[category.id].items[
                              item.key
                            ];

                          return (
                            <Link
                              key={item.key}
                              href={`${p}${item.href}`}
                              className="block p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
                            >
                              <div className="text-sm font-semibold text-slate-900 dark:text-white">
                                {itemData.title}
                              </div>
                              <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">
                                {itemData.desc}
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </nav>

            {/* --- RIGHT SIDE ACTIONS --- */}
            <div className="flex items-center gap-4">
              <LanguageSwitcher />

              {/* Mobile Menu Toggle (Visual Only - Implementation requires Client Component state) */}
              <button className="md:hidden p-2 text-slate-600 dark:text-slate-400">
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </header>
        {/* --- MAIN CONTENT --- */}
        <main className="flex-1 w-full">{children}</main>

        {/* --- FOOTER --- */}
        <footer className="border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 pt-16 pb-8">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
              {/* Brand Column */}
              <div className="col-span-1 md:col-span-2 space-y-4">
                <div className="flex items-center gap-2 font-bold text-lg">
                  <Mountain className="w-5 h-5 text-blue-600" />
                  <span>FlexiTools</span>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs leading-relaxed">
                  Secure, fast, and free online tools to manage your documents
                  globally. No registration required.
                </p>
              </div>

              {/* Tools Links */}
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-4">
                  Tools
                </h3>
                <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
                  <li>
                    <Link
                      href={`${p}/pdf-to-img`}
                      className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      {dict.navigation.pdf_to_img}
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={`${p}/img-to-pdf`}
                      className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      {dict.navigation.img_to_pdf}
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={`${p}/compress-pdf`}
                      className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      {dict.navigation.compress_pdf}
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Legal Links */}
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-4">
                  Legal
                </h3>
                <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
                  <li>
                    <Link
                      href="#"
                      className="hover:text-slate-900 dark:hover:text-white transition-colors"
                    >
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#"
                      className="hover:text-slate-900 dark:hover:text-white transition-colors"
                    >
                      Terms of Service
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#"
                      className="hover:text-slate-900 dark:hover:text-white transition-colors"
                    >
                      Contact Us
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            {/* Copyright */}
            <div className="pt-8 border-t border-slate-200 dark:border-slate-800 text-center">
              <p className="text-xs text-slate-500">
                &copy; {new Date().getFullYear()} FlexiTools. All rights
                reserved.
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
