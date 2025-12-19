import Link from "next/link";
import { getDictionary } from "@/lib/get-dictionary";
import { NAV_CONFIG } from "@/config/site"; // Import the config we made
import { Mountain, ChevronDown, Menu, X } from "lucide-react";
import LanguageSwitcher from "./LanguageSwitcher";

export default async function Header({ lang }) {
  const dict = await getDictionary(lang);

  // Prefix logic
  const p = lang === "en" ? "" : `/${lang}`;

  return (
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
  );
}
