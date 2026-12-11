// Design-токены Уровня 1 из Figma (файл «Уровень 1», секция «Интерфейс и компоненты»)
// Источник: https://www.figma.com/design/ibspqarJdPX1RngLbXpK0u
export const figmaTokens = {
  // Фон
  bg: '#171436',          // фон страницы
  surface: '#23204d',     // карточки, формы, инпуты, таблицы, кнопки вторичные
  surfaceAlt: '#24214d',  // поверхности (иконки-состояния)
  headerTable: '#2f2a6a', // заголовки таблицы + primary кнопка
  avatar: '#302b69',      // аватар
  badge: '#353060',       // бейдж статуса
  badgeAlt: '#203f57',    // бейдж статуса (альтернативный)
  border: '#3a3466',      // границы карточек

  // Текст
  textPrimary: '#e8e7ec',   // основной текст
  textSecondary: '#b9b3d4', // вторичный / подписи
  textMuted: '#8e88a8',     // приглушённый / плейсхолдеры
  textWhite: '#ffffff',     // заголовки / primary кнопки

  // Акценты
  accentBlue: '#79cee8',    // голубой / акцент / назначена
  accentPurple: '#8f85ff',  // фиолетовый / ссылки
  priorityNormal: '#bbb6ff',   // обычный приоритет / новая
  priorityHigh: '#ffd482',     // высокий приоритет
  priorityCritical: '#ff91ae', // критический приоритет
  danger: '#ff80a3',           // ошибка / критическое

  // Статусы-бейджи: фон + точка
  status: {
    new:      { bg: '#353060', dot: '#bbb6ff' },
    assigned: { bg: '#203f57', dot: '#79cee8' },
    waiting:  { bg: '#203f57', dot: '#ffd482' },
    progress: { bg: '#203f57', dot: '#ff91ae' },
    solved:   { bg: '#203f57', dot: '#79cee8' },
    closed:   { bg: '#353060', dot: '#8e88a8' }
  },

  // Приоритет-бейджи (текст + иконка)
  priority: {
    low:      '#b9b3d4',
    normal:   '#bbb6ff',
    high:     '#ffd482',
    critical: '#ff91ae'
  },

  // Экраны (desktop 1280)
  screens: {
    home:  { w: 1280, h: 1176 },
    login: { w: 1280, h: 900 },
    requests: { w: 1280, h: 1416 },
    detail: { w: 1280, h: 998 },
    profile: { w: 1280, h: 900 },
    dashboard: { w: 1280, h: 900 }
  },

  // Заголовки таблицы колонок
  tableColumns: ['Номер', 'Заявка', 'Клиент', 'Исполнитель', 'Статус', 'Приоритет']
}