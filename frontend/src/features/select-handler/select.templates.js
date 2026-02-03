import { SELECT_CONFIG } from "./select.config";

// Рендер option для общего селектора
export const renderPlaceholderOption = () => {
  return `<option value="" disabled selected>${SELECT_CONFIG.validation.NO_SELECT}</option>`;
};

// Рендер option для селектора конвертаций
export const renderConversionOption = (option) => {
  return `<option value="${option.value}">${option.label}</option>`;
};
