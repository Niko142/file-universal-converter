import { cleanupUrls } from "@/utils/download.utils";

/**
 * Управление состоянием загрузок и URL
 */
export const createDownloadState = () => {
  let downloadUrls = [];
  let lastDownloadURL = null;
  let lastFileName = null;

  return {
    // Сохранить одиночный файл
    setSingleFile: (url, filename) => {
      lastDownloadURL = url;
      lastFileName = filename;
    },

    // Сохранить множественные файлы
    setMultipleFiles: (urls) => {
      downloadUrls = urls;
    },

    // Получить данные одиночного файла
    getSingleFile: () => ({
      url: lastDownloadURL,
      filename: lastFileName,
    }),

    // Получить файл по индексу
    getFileByIndex: (index) => downloadUrls[index],

    // Очистить все URL
    cleanup: () => {
      cleanupUrls(downloadUrls, lastDownloadURL);
      downloadUrls = [];
      lastDownloadURL = null;
      lastFileName = null;
    },
  };
};
