import { updateIcons } from "@/config/lucide.config";
import { handleMultipleFiles, handleSingleFile } from "./result.handler";
import { createDownloadState } from "./result.states";
import { renderErrorMessage } from "./templates";

export const initResultHandler = () => {
  const resultContainer = document.querySelector(".results");
  const state = createDownloadState();

  // Отображение HTML-разметки
  const display = (html, visible = true) => {
    resultContainer.innerHTML = html;
    resultContainer.style.display = visible ? "block" : "none";
  };

  // Отображение результата
  const showResult = async (result) => {
    const { type, blob, filename, files } = result;
    state.cleanup();

    const handler =
      type === "single"
        ? await handleSingleFile(blob, filename, state)
        : await handleMultipleFiles(files, state);

    display(handler.html);
    handler.attachListeners(resultContainer);
    updateIcons();
  };

  // Отображение ошибки
  const showError = (message) => {
    display(renderErrorMessage(message));
    updateIcons();
  };

  // Очистка разметки и данных
  const clear = () => {
    display("", false);
    state.cleanup();
  };

  return {
    showResult,
    showError,
    clear,
  };
};
