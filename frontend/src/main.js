import { updateIcons } from "./config/lucide.config";
import { initProgressBar } from "./features/progress-bar";
import { initResultHandler } from "./features/result-handler";
import {
  initSelectHandler,
  validateConversionForm,
} from "./features/select-handler";
import { convertFiles } from "./services/conversion.service";

import "./style.css";

document.addEventListener("DOMContentLoaded", () => {
  // Инициализация иконок
  updateIcons();

  const form = document.querySelector(".converter-form");
  const fileInput = document.querySelector('input[type="file"]');
  const conversionSelect = document.querySelector("#conversion-type");
  const categorySelect = document.querySelector("#category");

  // Инициализация работы обработчика для демонстрации результатов
  const resultHandler = initResultHandler();

  // Инициализация логики работы select-компонентов
  const cleanupSelects = initSelectHandler({
    conversionSelector: conversionSelect,
    categorySelector: categorySelect,
    fileSelector: fileInput,
    errorHandler: resultHandler,
  });

  // Инициализация логики и функционала индикатора загрузки
  const progressBar = initProgressBar();

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    resultHandler.clear();

    // Валидация формы
    const isValid = validateConversionForm({
      files: fileInput.files,
      categoryValue: categorySelect.value,
      conversionValue: conversionSelect.value,
      onError: (message) => resultHandler.showError(message),
    });

    if (!isValid) return;

    // Подготовка данных
    const formData = new FormData();
    const files = fileInput.files;

    for (let file of files) {
      formData.append("files", file);
    }
    formData.append("conversion_type", conversionSelect.value);

    try {
      progressBar.show();

      // Конвертируем файлы
      const result = await convertFiles(formData, (percent) => {
        progressBar.fill(percent);
      });

      // Если все прошло успешно, то скрываем progress-bar и выводим результаты
      await progressBar.hide();
      resultHandler.showResult(result);
    } catch (err) {
      await progressBar.hide();
      resultHandler.showError(err.message);
    }
  };

  form.addEventListener("submit", handleFormSubmit);

  // cleanup для submit-слушателя
  const cleanupFormListener = () => {
    form.removeEventListener("submit", handleFormSubmit);
  };

  window.addEventListener("beforeunload", () => {
    cleanupSelects();
    cleanupFormListener();
    resultHandler.clear();
  });
});
