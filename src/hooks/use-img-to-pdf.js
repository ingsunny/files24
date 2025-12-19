"use client";

import { useState } from "react";
import { jsPDF } from "jspdf";

export function useImgToPdf() {
  const [isConverting, setIsConverting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("");
  const [error, setError] = useState(null);

  // --- CONFIGURATION ---
  const COMPRESSION_QUALITY = 0.75; // 0.75 = Good balance of size/quality
  const MAX_DIMENSION = 2000; // Resize images larger than this (pixels)

  const convertImgToPdf = async (files) => {
    setIsConverting(true);
    setProgress(0);
    setError(null);
    setStatus("Initializing...");

    try {
      const doc = new jsPDF();
      const fileArray = Array.from(files);
      const totalFiles = fileArray.length;

      // A4 Dimensions (mm)
      const pageWidth = 210;
      const pageHeight = 297;
      const margin = 10;
      const maxPageWidth = pageWidth - margin * 2;
      const maxPageHeight = pageHeight - margin * 2;

      for (let i = 0; i < totalFiles; i++) {
        const file = fileArray[i];
        setStatus(
          `Compressing & processing image ${i + 1} of ${totalFiles}...`
        );

        // 1. Compress & Resize Image
        const compressedDataUrl = await compressImage(
          file,
          MAX_DIMENSION,
          COMPRESSION_QUALITY
        );

        // 2. Get dimensions of the COMPRESSED image
        const dims = await getImageDimensions(compressedDataUrl);

        // 3. Calculate PDF Fit
        let finalWidth = dims.width * 0.264583; // px to mm
        let finalHeight = dims.height * 0.264583;

        // Scale down to fit page if needed
        const ratio = Math.min(
          maxPageWidth / finalWidth,
          maxPageHeight / finalHeight
        );
        if (ratio < 1) {
          finalWidth *= ratio;
          finalHeight *= ratio;
        }

        // Center Image
        const x = (pageWidth - finalWidth) / 2;
        const y = (pageHeight - finalHeight) / 2;

        // 4. Add Page (if not first)
        if (i > 0) {
          doc.addPage();
        }

        // 5. Add Image to PDF
        // IMPORTANT: Always use 'JPEG' here for compression, even if source was PNG
        doc.addImage(compressedDataUrl, "JPEG", x, y, finalWidth, finalHeight);

        // Update Progress
        setProgress(Math.round(((i + 1) / totalFiles) * 100));
      }

      setStatus("Saving PDF...");
      doc.save("compressed-images.pdf");
      setStatus("Done!");
    } catch (err) {
      console.error(err);
      setError("Failed to create PDF. Please ensure images are valid.");
    } finally {
      setIsConverting(false);
      setProgress(0);
      setStatus("");
    }
  };

  return { convertImgToPdf, isConverting, progress, status, error };
}

// --- HELPER: Compress & Resize Image ---
function compressImage(file, maxDimension, quality) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        // Calculate new dimensions
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > maxDimension) {
            height = Math.round((height *= maxDimension / width));
            width = maxDimension;
          }
        } else {
          if (height > maxDimension) {
            width = Math.round((width *= maxDimension / height));
            height = maxDimension;
          }
        }

        // Draw to Canvas
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");

        // Fill white background (fixes transparent PNGs turning black in JPEG)
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, width, height);

        // Draw image
        ctx.drawImage(img, 0, 0, width, height);

        // Export compressed JPEG
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.onerror = (error) => reject(error);
    };
    reader.onerror = (error) => reject(error);
  });
}

// --- HELPER: Get Dimensions ---
function getImageDimensions(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve({ width: img.width, height: img.height });
    img.onerror = reject;
    img.src = url;
  });
}
