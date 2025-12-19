"use client";

import { useImgToPdf } from "@/hooks/use-img-to-pdf";
import { Loader2, ImagePlus, FileOutput, Images } from "lucide-react";

export default function ImgToPdfClient({ dict }) {
  const { convertImgToPdf, isConverting, progress, status, error } =
    useImgToPdf();

  const handleFileChange = async (e) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      await convertImgToPdf(files);
    }
    e.target.value = ""; // Reset
  };

  return (
    <div className="max-w-4xl mx-auto mb-24">
      <div className="group relative w-full rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/50 p-12 text-center transition-all duration-300 hover:border-purple-500 hover:bg-purple-50/30 dark:hover:border-purple-400 shadow-sm hover:shadow-md">
        {/* INPUT */}
        <input
          type="file"
          className="absolute inset-0 z-50 h-full w-full cursor-pointer opacity-0"
          accept="image/png, image/jpeg, image/jpg, image/webp"
          multiple
          disabled={isConverting}
          onChange={handleFileChange}
        />

        {/* VISUALS */}
        <div className="flex flex-col items-center justify-center space-y-6 pointer-events-none">
          {isConverting ? (
            <div className="flex flex-col items-center animate-in fade-in zoom-in duration-300">
              <Loader2 className="h-12 w-12 text-purple-600 animate-spin mb-4" />
              <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-1">
                {status}
              </h3>
              <div className="w-64 h-2 bg-slate-200 rounded-full mt-2 overflow-hidden">
                <div
                  className="h-full bg-purple-600 transition-all duration-300 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          ) : (
            <>
              <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-white dark:bg-slate-800 shadow-lg ring-1 ring-slate-900/5 group-hover:scale-110 transition-transform duration-300">
                <Images className="h-10 w-10 text-purple-600 dark:text-purple-400" />
              </div>

              <div className="space-y-2 z-10">
                <div className="inline-flex items-center justify-center rounded-md bg-slate-900 dark:bg-purple-600 px-8 py-4 text-base font-medium text-white shadow transition-colors">
                  <ImagePlus className="mr-2 h-5 w-5" />
                  {dict.img_to_pdf.upload_button}{" "}
                  <span className="ml-1 opacity-70 text-xs">(Multiple)</span>
                </div>
                {error ? (
                  <p className="text-red-500 font-medium animate-pulse">
                    {error}
                  </p>
                ) : (
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                    JPG, PNG, WEBP or BMP
                  </p>
                )}
              </div>
            </>
          )}
        </div>

        {/* Background Pattern */}
        <div className="absolute inset-0 -z-10 opacity-20 bg-[radial-gradient(#a855f7_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
      </div>
    </div>
  );
}
