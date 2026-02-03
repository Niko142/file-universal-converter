import { createProgressBarInstance } from "./ProgressBar";
import { PROGRESS_CONFIG } from "./progressBar.config";

export const initProgressBar = () => {
  const form = document.querySelector(".converter-form");

  if (!form) {
    console.warn(PROGRESS_CONFIG.error.form.NOT_FOUND);
    return;
  }

  return createProgressBarInstance(form);
};
