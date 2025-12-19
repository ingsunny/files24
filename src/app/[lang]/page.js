import Link from "next/link";
import { getDictionary } from "../../lib/get-dictionary";
import {
  FileImage,
  FileText,
  Minimize2,
  ShieldCheck,
  Zap,
  Smartphone,
  ChevronDown,
  ArrowRight,
  Star,
} from "lucide-react";

export default async function Home({ params }) {
  // 1. Next.js 15: Await params
  const { lang } = await params;
  const dict = await getDictionary(lang);

  // 2. Prefix Logic
  const p = lang === "en" ? "" : `/${lang}`;
  const baseUrl = "https://your-domain.com";

  // 3. Tools Data
  const tools = [
    {
      slug: "pdf-to-img",
      title: dict.navigation.pdf_to_img,
      desc: dict.home.tools.pdf_to_img_desc,
      icon: <FileImage className="w-8 h-8 text-blue-600" />,
      color: "bg-blue-50 text-blue-600 border-blue-100",
    },
    {
      slug: "img-to-pdf",
      title: dict.navigation.img_to_pdf,
      desc: dict.home.tools.img_to_pdf_desc,
      icon: <FileText className="w-8 h-8 text-purple-600" />,
      color: "bg-purple-50 text-purple-600 border-purple-100",
    },
    {
      slug: "compress-pdf",
      title: dict.navigation.compress_pdf,
      desc: dict.home.tools.compress_desc,
      icon: <Minimize2 className="w-8 h-8 text-red-600" />,
      color: "bg-red-50 text-red-600 border-red-100",
    },
  ];

  // 4. SEO Schema (Optimized for Rich Results)
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: "YourSiteName",
        url: baseUrl,
        potentialAction: {
          "@type": "SearchAction",
          target: `${baseUrl}/search?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "ItemList",
        itemListElement: tools.map((tool, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: tool.title,
          url: `${baseUrl}${p}/${tool.slug}`,
        })),
      },
      {
        "@type": "FAQPage",
        "mainEntity: ": [
          {
            "@type": "Question",
            name: dict.home.faq.q1,
            acceptedAnswer: { "@type": "Answer", text: dict.home.faq.a1 },
          },
          {
            "@type": "Question",
            name: dict.home.faq.q2,
            acceptedAnswer: { "@type": "Answer", text: dict.home.faq.a2 },
          },
        ],
      },
    ],
  };

  return (
    <main className="min-h-screen bg-background text-foreground antialiased selection:bg-slate-100 dark:selection:bg-slate-800">
      {/* INJECT SCHEMA */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* --- HERO SECTION --- */}
      <section className="relative overflow-hidden pt-24 pb-32 lg:pt-32 lg:pb-40">
        {/* Abstract Background Pattern */}
        <div className="absolute inset-0 -z-10 h-full w-full bg-white dark:bg-slate-950 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>

        <div className="container mx-auto px-6 text-center max-w-5xl">
          <div className="inline-flex items-center rounded-full border border-slate-200 bg-white/50 backdrop-blur-sm px-3 py-1 text-sm font-medium text-slate-800 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-200 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <span className="flex h-2 w-2 rounded-full bg-blue-600 mr-2 animate-pulse"></span>
            {dict.home.hero.subtitle || "New Version 2.0 Available"}
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 dark:text-white mb-6 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100">
            {dict.home.hero.title}
          </h1>

          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed animate-in fade-in slide-in-from-bottom-6 duration-700 delay-200">
            {dict.home.hero.description ||
              "Every tool you need to use PDFs, at your fingertips. All are 100% FREE and easy to use! Merge, split, compress, convert, rotate, unlock and watermark PDFs with just a few clicks."}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300">
            <Link
              href={`${p}/pdf-to-img`}
              className="inline-flex h-12 items-center justify-center rounded-md bg-slate-900 px-8 text-sm font-medium text-white shadow hover:bg-slate-900/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:pointer-events-none disabled:opacity-50 dark:bg-slate-50 dark:text-slate-900 dark:hover:bg-slate-50/90 transition-all hover:scale-105"
            >
              {dict.home.hero.cta}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <div className="flex items-center gap-1 text-sm text-slate-500 font-medium">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span>4.9/5 Rating</span>
            </div>
          </div>
        </div>
      </section>

      {/* --- TOOLS GRID --- */}
      <section className="py-20 px-6 bg-slate-50/50 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-2">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              {dict.home.tools_section.title}
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              {dict.home.tools_section.description}
            </p>
          </div>

          <nav>
            <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {tools.map((tool) => (
                <li key={tool.slug}>
                  <Link
                    href={`${p}/${tool.slug}`}
                    className="group relative block h-full bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-8 shadow-sm transition-all duration-200 hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700 hover:-translate-y-1"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div
                        className={`p-3 rounded-lg ${tool.color} group-hover:scale-110 transition-transform duration-300`}
                      >
                        {tool.icon}
                      </div>
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-400">
                        <ArrowRight className="w-5 h-5 -rotate-45" />
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {tool.title}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                      {tool.desc}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {/* --- TRUST/FEATURES --- */}
      <section className="py-24 px-6 bg-white dark:bg-slate-950">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-16">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="h-12 w-12 rounded-full bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              {dict.home.features.secure_title}
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed max-w-xs">
              {dict.home.features.secure_desc}
            </p>
          </div>
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="h-12 w-12 rounded-full bg-amber-100 dark:bg-amber-900/20 flex items-center justify-center text-amber-600 dark:text-amber-400">
              <Zap className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              {dict.home.features.fast_title}
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed max-w-xs">
              {dict.home.features.fast_desc}
            </p>
          </div>
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="h-12 w-12 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center text-green-600 dark:text-green-400">
              <Smartphone className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              {dict.home.features.device_title}
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed max-w-xs">
              {dict.home.features.device_desc}
            </p>
          </div>
        </div>
      </section>

      {/* --- FAQ SECTION (Shadcn Accordion Style) --- */}
      <section className="py-24 px-6 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              {dict.home.faq.title}
            </h2>
          </div>

          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {[1, 2, 3].map((i) => (
              <details key={i} className="group">
                <summary className="flex cursor-pointer items-center justify-between py-6 font-medium text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors list-none [&::-webkit-details-marker]:hidden">
                  <span>{dict.home.faq[`q${i}`]}</span>
                  <ChevronDown className="h-4 w-4 text-slate-500 transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <div className="pb-6 text-slate-600 dark:text-slate-400 leading-relaxed text-sm animate-in slide-in-from-top-2 fade-in duration-200">
                  <p>{dict.home.faq[`a${i}`]}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
