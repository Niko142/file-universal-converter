import { SELECT_CONFIG } from "./select.config";

// Валидация формы для конвертации
export const validateConversionForm = ({
  files,
  categoryValue,
  conversionValue,
  onError,
}) => {
  const { NO_FILES, NO_CATEGORY, NO_CONVERSION } = SELECT_CONFIG.validation;

  if (files.length === 0) {
    onError(NO_FILES);
    return false;
  }

  if (!categoryValue) {
    onError(NO_CATEGORY);
    return false;
  }

  if (!conversionValue) {
    onError(NO_CONVERSION);
    return false;
  }

  return true;
};
