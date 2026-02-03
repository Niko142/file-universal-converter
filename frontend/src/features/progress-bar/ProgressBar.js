import { PROGRESS_CONFIG } from "./progressBar.config";
import { clampPercent } from "@/utils/progress.utils";
import { createProgressBar } from "./progressBar.templates";

const { HIDE_DELAY, TEXTS, THRESHOLDS } = PROGRESS_CONFIG;

export const createProgressBarInstance = (form) => {
  form.insertAdjacentHTML("beforeend", createProgressBar());

  const progressBar = form.querySelector(".progress");
  const progressText = progressBar.querySelector(".progress__text");
  const progressFill = progressBar.querySelector(".progress__fill");

  // Таймаут для отложенного скрытия прогресс-бара
  let hideTimeout = null;

  return {
    // Показываем пользователю прогресс-бар
    show: (text = TEXTS.PREPARING) => {
      progressText.textContent = text;
      progressBar.classList.add("active");
    },

    // Скрываем прогресс-бар при окончании загрузки
    hide: () => {
      return new Promise((resolve) => {
        if (hideTimeout) clearTimeout(hideTimeout);

        hideTimeout = setTimeout(() => {
          progressBar.classList.remove("active");
          progressFill.style.width = "0%";
          hideTimeout = null;
          resolve();
        }, HIDE_DELAY);
      });
    },

    // Заполнение прогресс-бара на основе процента загрузки
    fill: (percent) => {
      const clampedPercent = clampPercent(percent);
      requestAnimationFrame(() => {
        progressFill.style.width = `${clampedPercent}%`;
      });

      if (clampedPercent < THRESHOLDS.NEAR_COMPLETE) {
        progressText.textContent = TEXTS.PREPARING;
      } else {
        progressText.textContent = TEXTS.COMPLETE;
      }
    },
  };
};

// export const initProgressBar = () => {
//   const form = document.querySelector(".converter-form");

//   if (!form) {
//     console.warn(error.form.NOT_FOUND);
//     return;
//   }

//   return createProgressBarInstance(form);
// };
