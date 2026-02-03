// Типы конвертаций файлов, доступные в приложении
export const CONVERSIONS_OPTIONS = {
  fonts: [
    { value: "ttf2woff", label: "TTF → WOFF" },
    { value: "ttf2woff2", label: "TTF → WOFF2" },
  ],
  docs: [
    { value: "png2pdf", label: "PNG → PDF" },
    { value: "jpg2pdf", label: "JPG → PDF" },
    { value: "webp2pdf", label: "WEBP → PDF" },
  ],
  images: [
    { value: "png2jpg", label: "PNG → JPG" },
    { value: "jpg2png", label: "JPG → PNG" },
    { value: "png2webp", label: "PNG → WEBP" },
    { value: "jpg2webp", label: "JPG → WEBP" },
    { value: "webp2png", label: "WEBP → PNG" },
    { value: "webp2jpg", label: "WEBP → JPG" },
  ],
};
