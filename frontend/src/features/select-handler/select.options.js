import {
  renderConversionOption,
  renderPlaceholderOption,
} from "./select.templates";

/**
 * Заполнение селектора подходящими опциями на основе расширения файла
 * @param {HTMLSelectElement} conversionSelect - Селектор формата конвертации
 * @param {Array} availableOptions - Доступные варианты конвертации
 * @param {string} fileExtension - Расширение загруженного файла
 */
export const populateConversionOptions = (
  conversionSelect,
  availableOptions,
  fileExtension,
) => {
  // Очистка и добавление placeholder
  conversionSelect.innerHTML = renderPlaceholderOption();

  // Фильтрация опций по расширению
  const matchingOptions = availableOptions.filter((option) =>
    option.value.startsWith(fileExtension),
  );

  // Добавление подходящих опций
  matchingOptions.forEach((option) => {
    conversionSelect.insertAdjacentHTML(
      "beforeend",
      renderConversionOption(option),
    );
  });

  conversionSelect.disabled = matchingOptions.length === 0;
};
