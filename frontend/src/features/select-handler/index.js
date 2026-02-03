import { CONVERSIONS_OPTIONS } from "@/constants/conversion-options";
import {
  getFileExtensions,
  getUniqueExtensions,
} from "@/utils/extensions.utils";

import { SELECT_CONFIG } from "./select.config";
import { populateConversionOptions } from "./select.options";
import { enableCategorySelect, updateSelects } from "./select.states";

export { validateConversionForm } from "./select.validation";

// Инициализация логики работы селекторов конвертации
export const initSelectHandler = ({
  conversionSelector,
  categorySelector,
  fileSelector,
  errorHandler,
}) => {
  // Обработчик изменения файла для конвертирования
  const handleFileChange = () => {
    conversionSelector.value = "";

    // Нет файлов - сброс селекторов
    if (fileSelector.files.length === 0) {
      updateSelects(categorySelector, conversionSelector);
      return;
    }

    // Проверка на одинаковый тип файлов
    const uniqueExtensions = getUniqueExtensions(fileSelector.files);

    if (uniqueExtensions.length > 1) {
      updateSelects(categorySelector, conversionSelector);
      errorHandler.showError(SELECT_CONFIG.error.NOT_SAME_EXTENSIONS);
      return;
    }

    enableCategorySelect(categorySelector);
  };

  // Обработчик изменения категории для загрузки соответствующих опций конвертации
  const handleCategoryChange = () => {
    const categoryOptions = CONVERSIONS_OPTIONS[categorySelector.value] || [];
    const fileExtension = getFileExtensions(fileSelector.files)[0];

    populateConversionOptions(
      conversionSelector,
      categoryOptions,
      fileExtension,
    );
  };

  // Слушатели событий для селекторов
  fileSelector.addEventListener("change", handleFileChange);
  categorySelector.addEventListener("change", handleCategoryChange);

  return () => {
    fileSelector.removeEventListener("change", handleFileChange);
    categorySelector.removeEventListener("change", handleCategoryChange);
  };
};
