"use client";

import { useState } from "react";
import JSZip from "jszip";
import { saveAs } from "file-saver";

export function usePdfToImg() {
  const [isConverting, setIsConverting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("");
  // New state to track specific failures
  const [skippedFiles, setSkippedFiles] = useState([]);
  const [error, setError] = useState(null);

  const convertPdfToImages = async (files) => {
    setIsConverting(true);
    setProgress(0);
    setSkippedFiles([]); // Reset skipped list
    setError(null);
    setStatus("Initializing...");

    try {
      const pdfjsLib = await import("pdfjs-dist");
      pdfjsLib.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;

      const masterZip = new JSZip();
      const fileArray = Array.from(files);
      const totalFiles = fileArray.length;
      let successfulFiles = 0;

      // Loop through files
      for (let fIndex = 0; fIndex < totalFiles; fIndex++) {
        const file = fileArray[fIndex];

        // --- FAULT TOLERANCE START ---
        // We wrap EACH file in its own try/catch
        try {
          setStatus(
            `Processing "${file.name}" (${fIndex + 1}/${totalFiles})...`
          );

          const arrayBuffer = await file.arrayBuffer();

          // PDF.js will throw here if password protected
          const pdf = await pdfjsLib.getDocument({
            data: arrayBuffer,
            // This prevents the browser standard password prompt, allowing us to catch the error
            password: "",
          }).promise;

          const totalPages = pdf.numPages;
          const folderName = file.name.replace(".pdf", "");
          const imgFolder =
            totalFiles > 1 ? masterZip.folder(folderName) : masterZip;

          for (let pIndex = 1; pIndex <= totalPages; pIndex++) {
            const page = await pdf.getPage(pIndex);
            const viewport = page.getViewport({ scale: 2 });

            const canvas = document.createElement("canvas");
            const context = canvas.getContext("2d");
            canvas.height = viewport.height;
            canvas.width = viewport.width;

            await page.render({ canvasContext: context, viewport }).promise;

            const blob = await new Promise((resolve) =>
              canvas.toBlob(resolve, "image/jpeg", 0.8)
            );

            imgFolder.file(`page-${pIndex}.jpg`, blob);

            // Progress Logic
            const fileContribution = 100 / totalFiles;
            const pageContribution = fileContribution / totalPages;
            const currentProgress =
              fIndex * fileContribution + pIndex * pageContribution;
            setProgress(Math.round(currentProgress));
          }

          successfulFiles++;
        } catch (err) {
          console.error(`Error processing ${file.name}:`, err);

          // Detect specific error types
          let reason = "Unknown Error";
          if (
            err.name === "PasswordException" ||
            err.message.includes("Password")
          ) {
            reason = "Password Protected";
          } else if (err.name === "InvalidPDFException") {
            reason = "Corrupted File";
          }

          // Add to skipped list
          setSkippedFiles((prev) => [...prev, { name: file.name, reason }]);
          // continue; <--- Implicit, loop keeps going
        }
        // --- FAULT TOLERANCE END ---
      }

      // Only generate ZIP if at least one file worked
      if (successfulFiles > 0) {
        setStatus("Zipping files...");
        const content = await masterZip.generateAsync({ type: "blob" });
        const zipName =
          successfulFiles > 1
            ? "converted-images-batch.zip"
            : "converted-images.zip";
        saveAs(content, zipName);
        setStatus("Done!");
      } else if (fileArray.length > 0) {
        // All files failed
        setError(
          "Could not process any of the files. Please check the error report."
        );
      }
    } catch (err) {
      console.error("Critical Error:", err);
      setError("A critical error stopped the process.");
    } finally {
      setIsConverting(false);
      setProgress(0);
      setStatus("");
    }
  };

  return {
    convertPdfToImages,
    isConverting,
    progress,
    status,
    error,
    skippedFiles,
  };
}
