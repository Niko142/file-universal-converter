/**
 * Функция для получения расширений файлов из списка файлов
 * @param {*} fileList - Список файлов
 * @returns Массив расширений файлов или ничего, если расширение отсутствует
 */
export function getFileExtensions(fileList) {
  return [...fileList].map((file) => {
    const splitFile = file.name.split(".");

    return splitFile.length > 1 ? splitFile.pop().toLowerCase() : "";
  });
}

/**
 * Функция для получения уникальных расширений файлов
 * @param {*} files - Список файлов
 * @returns Массив уникальных расширений файлов
 */
export function getUniqueExtensions(files) {
  const extensions = getFileExtensions(files);
  return [...new Set(extensions)];
}
