import {
  CircleCheck,
  CircleX,
  createIcons,
  Download,
  FolderDown,
  RefreshCcw,
} from "lucide";
// Конфиг используемых иконок
export const ICONS_CONFIG = {
  icons: {
    CircleCheck,
    CircleX,
    Download,
    FolderDown,
    RefreshCcw,
  },
  attrs: {
    width: 22,
    height: 22,
  },
};

// Функция для обновления иконок
export const updateIcons = (element = null) => {
  const config = { ...ICONS_CONFIG };

  if (element) {
    config.nodes = [element];
  }

  createIcons(config);
};
