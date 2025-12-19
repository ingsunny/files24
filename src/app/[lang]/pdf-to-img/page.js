import PdfToImgClient from "@/components/tools/pdf-to-img-client";
import { getDictionary } from "../../../lib/get-dictionary";
import {
  UploadCloud,
  CheckCircle2,
  Zap,
  FileUp,
  ArrowRight,
} from "lucide-react";

// --- METADATA GENERATION ---
export async function generateMetadata({ params }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return {
    title: dict.pdf_to_img.seo_title,
    description: dict.pdf_to_img.seo_desc,
    alternates: {
      canonical:
        lang === "en"
          ? "https://your-site.com/pdf-to-img"
          : `https://your-site.com/${lang}/pdf-to-img`,
    },
  };
}

// --- PAGE COMPONENT ---
export default async function PdfToImgPage({ params }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  // JSON-LD for Software Application
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: dict.pdf_to_img.title,
    operatingSystem: "Any",
    applicationCategory: "ProductivityApplication",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      ratingCount: "1240",
    },
  };

  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="container mx-auto px-4 py-16 md:py-24 max-w-6xl">
        {/* --- HEADER --- */}
        <div className="text-center mb-12 space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {dict.pdf_to_img.title}
          </h1>
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            {dict.pdf_to_img.description}
          </p>
        </div>

        <PdfToImgClient dict={dict} />

        {/* --- HOW IT WORKS (SEO Content) --- */}
        <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-8 md:p-12 shadow-sm">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              How to convert PDF to Image
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            {/* Connecting Line (Desktop Only) */}
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-transparent via-slate-200 dark:via-slate-800 to-transparent -z-10" />

            {/* Step 1 */}
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm relative z-10">
                <span className="absolute -top-2 -left-2 flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white ring-2 ring-white dark:ring-slate-950">
                  1
                </span>
                <UploadCloud className="h-8 w-8 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-slate-900 dark:text-white mb-2">
                  {dict.pdf_to_img.steps.step_1_title}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-[250px] mx-auto">
                  {dict.pdf_to_img.steps.step_1_desc}
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm relative z-10">
                <span className="absolute -top-2 -left-2 flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white ring-2 ring-white dark:ring-slate-950">
                  2
                </span>
                <Zap className="h-8 w-8 text-amber-500" />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-slate-900 dark:text-white mb-2">
                  {dict.pdf_to_img.steps.step_2_title}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-[250px] mx-auto">
                  {dict.pdf_to_img.steps.step_2_desc}
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm relative z-10">
                <span className="absolute -top-2 -left-2 flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white ring-2 ring-white dark:ring-slate-950">
                  3
                </span>
                <CheckCircle2 className="h-8 w-8 text-green-500" />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-slate-900 dark:text-white mb-2">
                  {dict.pdf_to_img.steps.step_3_title}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-[250px] mx-auto">
                  {dict.pdf_to_img.steps.step_3_desc}
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
