// src/config/site.js
import { FileText, Image as ImageIcon, FileSpreadsheet } from "lucide-react";

export const NAV_CONFIG = [
  {
    id: "pdf", // Matches JSON key
    icon: FileText,
    path: null, // It's a category, not a link
    items: [
      { key: "pdf_to_img", href: "/pdf-to-img" },
      { key: "img_to_pdf", href: "/img-to-pdf" },
      { key: "compress_pdf", href: "/compress-pdf" },
    ],
  },
  {
    id: "image",
    icon: ImageIcon,
    path: null,
    items: [
      { key: "resize_img", href: "/resize-image" },
      { key: "convert_img", href: "/convert-image" },
    ],
  },
  {
    id: "converters",
    icon: FileSpreadsheet,
    path: null,
    items: [
      { key: "csv_to_excel", href: "/csv-to-excel" },
      { key: "excel_to_pdf", href: "/excel-to-pdf" },
    ],
  },
];
