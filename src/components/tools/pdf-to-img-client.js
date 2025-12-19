"use client";

import { usePdfToImg } from "@/hooks/use-pdf-to-img";
import {
  Loader2,
  UploadCloud,
  FileUp,
  FileStack,
  AlertTriangle,
  XCircle,
} from "lucide-react";

export default function PdfToImgClient({ dict }) {
  // Grab the new skippedFiles state
  const {
    convertPdfToImages,
    isConverting,
    progress,
    status,
    error,
    skippedFiles,
  } = usePdfToImg();

  const handleFileChange = async (e) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      await convertPdfToImages(files);
    }
    // Reset input so user can select same files again if needed
    e.target.value = "";
  };

  return (
    <div className="max-w-4xl mx-auto mb-24 space-y-6">
      {/* 1. THE DROPZONE */}
      <div className="group relative w-full rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/50 p-12 text-center transition-all duration-300 hover:border-blue-500 hover:bg-blue-50/30 shadow-sm hover:shadow-md">
        <input
          type="file"
          className="absolute inset-0 z-50 h-full w-full cursor-pointer opacity-0"
          accept=".pdf"
          multiple
          disabled={isConverting}
          onChange={handleFileChange}
        />

        <div className="flex flex-col items-center justify-center space-y-6 pointer-events-none">
          {isConverting ? (
            <div className="flex flex-col items-center animate-in fade-in zoom-in duration-300">
              <Loader2 className="h-12 w-12 text-blue-600 animate-spin mb-4" />
              <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-1">
                {status}
              </h3>
              <div className="w-64 h-2 bg-slate-200 rounded-full mt-2 overflow-hidden">
                <div
                  className="h-full bg-blue-600 transition-all duration-300 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          ) : (
            <>
              <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-white dark:bg-slate-800 shadow-lg ring-1 ring-slate-900/5 group-hover:scale-110 transition-transform duration-300">
                <FileStack className="h-10 w-10 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="space-y-2 z-10">
                <div className="inline-flex items-center justify-center rounded-md bg-slate-900 dark:bg-blue-600 px-8 py-4 text-base font-medium text-white shadow transition-colors">
                  <FileUp className="mr-2 h-5 w-5" />
                  {dict.pdf_to_img.upload_button}{" "}
                  <span className="ml-1 opacity-70 text-xs">(s)</span>
                </div>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  Drop one or multiple PDFs here
                </p>
              </div>
            </>
          )}
        </div>
        <div className="absolute inset-0 -z-10 opacity-20 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
      </div>

      {/* 2. ERROR / SKIPPED REPORT - ONLY SHOWS IF ISSUES EXIST */}
      {(error || skippedFiles.length > 0) && (
        <div className="rounded-xl border border-red-200 bg-red-50 dark:bg-red-900/20 dark:border-red-900 p-4 animate-in slide-in-from-top-2">
          {/* General Error */}
          {error && (
            <div className="flex items-center gap-3 text-red-700 dark:text-red-400 font-medium mb-2">
              <XCircle className="w-5 h-5" />
              {error}
            </div>
          )}

          {/* List of specific files skipped */}
          {skippedFiles.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-semibold text-sm">
                <AlertTriangle className="w-4 h-4" />
                Some files were skipped:
              </div>
              <ul className="space-y-1 ml-6 list-disc text-sm text-red-600 dark:text-red-300">
                {skippedFiles.map((file, idx) => (
                  <li key={idx}>
                    <span className="font-medium text-slate-900 dark:text-white">
                      "{file.name}"
                    </span>
                    <span className="opacity-80"> — {file.reason}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
