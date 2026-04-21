/**
 * Copyright (c) 2026 SekjuRiczard.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

export const miniProjects = [
  {
    id: 'counter-app',
    name: 'Counter App',
    description: 'Prosty licznik z increment/decrement i reset',
    tech: ['React', 'TypeScript'],
    preview: '/playground/counter-app',
  },
  {
    id: 'todo-list',
    name: 'Todo List',
    description: 'Lista zadań z localStorage i filtrowaniem',
    tech: ['React', 'TypeScript'],
    preview: '/playground/todo-list',
  },
  {
    id: 'color-picker',
    name: 'Color Picker',
    description: 'Wybieracz kolorów z HEX/RGB/HSL konwersją',
    tech: ['React', 'TypeScript'],
    preview: '/playground/color-picker',
  },
  {
    id: 'calculator',
    name: 'Calculator',
    description: 'Kalkulator z podstawowymi operacjami matematycznymi',
    tech: ['React', 'TypeScript'],
    preview: '/playground/calculator',
  },
  {
    id: 'timer',
    name: 'Timer & Stopwatch',
    description: 'Stoper i odliczanie czasu',
    tech: ['React', 'TypeScript'],
    preview: '/playground/timer',
  },
  {
    id: 'random-quote',
    name: 'Random Quote Generator',
    description: 'Generator losowych cytatów motywacyjnych',
    tech: ['React', 'TypeScript'],
    preview: '/playground/random-quote',
  },
  {
    id: 'weather-widget',
    name: 'Weather Widget',
    description: 'Widget pogodowy dla wybranego miasta',
    tech: ['React', 'TypeScript'],
    preview: '/playground/weather-widget',
  },
  {
    id: 'markdown-preview',
    name: 'Markdown Previewer',
    description: 'Live preview dla składni Markdown',
    tech: ['React', 'TypeScript'],
    preview: '/playground/markdown-preview',
  },
  {
    id: 'image-gallery',
    name: 'Image Gallery',
    description: 'Galeria zdjęć z lightbox i filtrowaniem',
    tech: ['React', 'TypeScript'],
    preview: '/playground/image-gallery',
  },
  {
    id: 'accordion-faq',
    name: 'Accordion FAQ',
    description: 'Rozwijane FAQ z animacjami',
    tech: ['React', 'TypeScript'],
    preview: '/playground/accordion-faq',
  },
  {
    id: 'tabs-component',
    name: 'Tabs Component',
    description: 'Komponent zakładek z różnymi wariantami',
    tech: ['React', 'TypeScript'],
    preview: '/playground/tabs-component',
  },
  {
    id: 'modal-dialog',
    name: 'Modal Dialog',
    description: 'Modalny dialog z różnymi opcjami',
    tech: ['React', 'TypeScript'],
    preview: '/playground/modal-dialog',
  },
  {
    id: 'form-validation',
    name: 'Form Validation',
    description: 'Formularz z walidacją w czasie rzeczywistym',
    tech: ['React', 'TypeScript', 'React Hook Form'],
    preview: '/playground/form-validation',
  },
  {
    id: 'drag-drop-list',
    name: 'Drag & Drop List',
    description: 'Lista z możliwością przeciągania elementów',
    tech: ['React', 'TypeScript', 'React DnD'],
    preview: '/playground/drag-drop-list',
  },
  {
    id: 'infinite-scroll',
    name: 'Infinite Scroll',
    description: 'Nieskończone przewijanie z lazy loading',
    tech: ['React', 'TypeScript'],
    preview: '/playground/infinite-scroll',
  },
  {
    id: 'search-filter',
    name: 'Search & Filter',
    description: 'Wyszukiwanie i filtrowanie listy elementów',
    tech: ['React', 'TypeScript'],
    preview: '/playground/search-filter',
  },
  {
    id: 'chart-dashboard',
    name: 'Chart Dashboard',
    description: 'Dashboard z wykresami i statystykami',
    tech: ['React', 'TypeScript', 'Recharts'],
    preview: '/playground/chart-dashboard',
  },
  {
    id: 'theme-switcher',
    name: 'Theme Switcher',
    description: 'Przełącznik motywów jasny/ciemny',
    tech: ['React', 'TypeScript'],
    preview: '/playground/theme-switcher',
  },
  {
    id: 'progress-bar',
    name: 'Progress Bar',
    description: 'Animowany pasek postępu z różnymi wariantami',
    tech: ['React', 'TypeScript'],
    preview: '/playground/progress-bar',
  },
  {
    id: 'notification-system',
    name: 'Notification System',
    description: 'System powiadomień toast z kolejkowaniem',
    tech: ['React', 'TypeScript'],
    preview: '/playground/notification-system',
  },
];

export const mainProjects = [
  {
    id: 'ecommerce-platform',
    name: 'E-commerce Platform',
    description:
      'Pełnofunkcjonalna platforma e-commerce z koszykiem, płatnościami i panelem admina',
    tech: ['React', 'TypeScript', 'Redux', 'Stripe'],
    preview: '/playground/ecommerce-platform',
    repo: 'https://github.com/username/ecommerce',
    readme: 'https://github.com/username/ecommerce#readme',
  },
  {
    id: 'task-manager',
    name: 'Task Manager Pro',
    description:
      'Zaawansowany menedżer zadań z drag & drop, kategoryzacją i współpracą zespołową',
    tech: ['React', 'TypeScript', 'React DnD', 'Firebase'],
    preview: '/playground/task-manager',
    repo: 'https://github.com/username/task-manager',
    readme: 'https://github.com/username/task-manager#readme',
  },
  {
    id: 'dashboard-analytics',
    name: 'Analytics Dashboard',
    description:
      'Dashboard analityczny z interaktywnymi wykresami i real-time data',
    tech: ['React', 'TypeScript', 'Recharts', 'WebSocket'],
    preview: '/playground/dashboard-analytics',
    repo: 'https://github.com/username/analytics-dashboard',
    readme: 'https://github.com/username/analytics-dashboard#readme',
  },
  {
    id: 'weather-app',
    name: 'Weather Forecast App',
    description:
      'Aplikacja pogodowa z prognozą 7-dniową i interaktywnymi mapami',
    tech: ['React', 'TypeScript', 'OpenWeather API', 'Leaflet'],
    preview: '/playground/weather-app',
    repo: 'https://github.com/username/weather-app',
    readme: 'https://github.com/username/weather-app#readme',
  },
  {
    id: 'chat-application',
    name: 'Real-time Chat',
    description:
      'Aplikacja czatu z wiadomościami real-time, roomami i emotkonami',
    tech: ['React', 'TypeScript', 'Socket.io', 'Node.js'],
    preview: '/playground/chat-application',
    repo: 'https://github.com/username/chat-app',
    readme: 'https://github.com/username/chat-app#readme',
  },
  {
    id: 'mini-projects',
    name: 'mini-projects',
    description: 'Kolekcja 20 małych projektów demonstracyjnych w React',
    tech: ['React', 'TypeScript', 'Various'],
    children: miniProjects,
  },
];
