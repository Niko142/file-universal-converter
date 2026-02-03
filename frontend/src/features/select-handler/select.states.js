// Сброс и блокировка селекторов
export const updateSelects = (categorySelect, conversionSelect) => {
  categorySelect.disabled = true;
  categorySelect.value = "";

  conversionSelect.disabled = true;
  conversionSelect.value = "";
};

// Разблокировка селектора категории
export const enableCategorySelect = (categorySelect) => {
  categorySelect.disabled = false;
};
