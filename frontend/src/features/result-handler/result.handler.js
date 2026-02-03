import { downloadFile, downloadZip } from "@/services/conversion.service";
import { triggerDownload } from "@/utils/download.utils";
import { RESULT_CONFIG } from "./result.config";
import { createObjectUrl, revokeObjectURL } from "@/utils/url.utils";
import { createConversionResults, renderFileInfo } from "./templates";

// Инициализация фабричной логики результатов конвертации
const conversionTemplates = createConversionResults();

const { NO_VALID_FILES, ZIP_DOWNLOAD, FILE_DOWNLOAD } =
  RESULT_CONFIG.ERROR_MESSAGES;

// Загрузка файлов
const loadFiles = async (files) => {
  const loadedFiles = await Promise.all(
    files.map(async (file) => {
      try {
        const blob = await downloadFile(file.id);
        const url = createObjectUrl(blob);

        return {
          ...file,
          size: blob.size,
          url,
        };
      } catch (err) {
        console.error(FILE_DOWNLOAD(file.filename), err);
        return null;
      }
    }),
  );

  return loadedFiles.filter(Boolean);
};

// Обработка одиночного файла
export const handleSingleFile = async (blob, filename, state) => {
  const url = createObjectUrl(blob);
  state.setSingleFile(url, filename);

  return {
    html: conversionTemplates.singleResult({ filename, size: blob.size }),
    attachListeners: (container) => {
      const { url, filename } = state.getSingleFile();
      container
        .querySelector(".btn--download")
        .addEventListener("click", () => triggerDownload(url, filename));
    },
  };
};

// Обработка множественных файлов
export const handleMultipleFiles = async (filesData, state) => {
  const validFiles = await loadFiles(filesData);

  if (validFiles.length === 0) {
    throw new Error(NO_VALID_FILES);
  }

  state.setMultipleFiles(validFiles);

  const filesList = validFiles
    .map((file, index) => renderFileInfo({ ...file, index }))
    .join("");

  return {
    html: conversionTemplates.multipleResult({
      filesList,
      filesLength: validFiles.length,
    }),
    // Варианты скачивания файлов
    attachListeners: (container) => {
      // 1. Скачивание по отдельности
      container.querySelectorAll(".btn--download-single").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const index = parseInt(e.target.getAttribute("data-index"), 10);
          const file = state.getFileByIndex(index);
          triggerDownload(file.url, file.filename);
        });
      });

      // 2. Скачивание в ZIP-формате
      container
        .querySelector(".btn--download-zip")
        .addEventListener("click", () => handleZipDownload(filesData));
    },
  };
};

// Обработчик скачивания файлов в ZIP
const handleZipDownload = async (files) => {
  try {
    const filesId = files.map((file) => file.id);
    const blob = await downloadZip(filesId);

    const zipUrl = createObjectUrl(blob);
    triggerDownload(zipUrl, RESULT_CONFIG.default.ZIP_NAME);
    revokeObjectURL(zipUrl);
  } catch (err) {
    console.error(ZIP_DOWNLOAD, err.message);
  }
};
