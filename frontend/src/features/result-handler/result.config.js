export const RESULT_CONFIG = {
  ERROR_MESSAGES: {
    NO_VALID_FILES: "Не удалось загрузить файлы",
    ZIP_DOWNLOAD: "Ошибка при скачивании ZIP",
    FILE_DOWNLOAD: (filename) => `Ошибка загрузки файла ${filename}`,
  },
  default: {
    ZIP_NAME: "Converted-files.zip",
  },
};
