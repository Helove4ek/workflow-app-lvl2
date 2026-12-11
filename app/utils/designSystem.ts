// Дизайн-система Уровня 1 из Figma (файл «Уровень 1», секция «1 Уровень»).
// Шрифт: Montserrat. Все значения выверены по data API Figma.

export const font = 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'

export const colors = {
  bg: '#171436',
  surface: '#23204d',
  surfaceAlt: '#24214d',
  primary: '#2f2a6a',      // кнопки primary, заголовки таблицы
  avatar: '#302b69',
  badge: '#353060',
  badgeAlt: '#203f57',
  border: '#3a3466',

  textPrimary: '#e8e7ec',
  textSecondary: '#b9b3d4',
  textMuted: '#8e88a8',
  textWhite: '#ffffff',

  accentBlue: '#79cee8',
  accentPurple: '#8f85ff',
  priorityNormal: '#bbb6ff',
  priorityHigh: '#ffd482',
  priorityCritical: '#ff91ae',
  danger: '#ff80a3'
}

// тёмная тема на :root
export const cssVars = `
:root {
  --bg: #171436;
  --surface: #23204d;
  --surface-alt: #24214d;
  --primary: #2f2a6a;
  --avatar: #302b69;
  --badge: #353060;
  --badge-alt: #203f57;
  --border: #3a3466;
  --text-primary: #e8e7ec;
  --text-secondary: #b9b3d4;
  --text-muted: #8e88a8;
  --text-white: #ffffff;
  --accent-blue: #79cee8;
  --accent-purple: #8f85ff;
  --prio-normal: #bbb6ff;
  --prio-high: #ffd482;
  --prio-critical: #ff91ae;
  --danger: #ff80a3;
  --font: ${font};
}
`