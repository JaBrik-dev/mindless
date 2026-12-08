# Mindless

[![CI/CD](https://github.com/JaBrik-dev/mindless/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/JaBrik-dev/mindless/actions/workflows/ci-cd.yml)

**Демо:** https://jabrik-dev.github.io/mindless/

Mindless — ежедневник для задач, привычек и настроения. Это мобильное веб-приложение, рассчитанное на запуск внутри Telegram как Mini App: пользователь авторизуется через данные Telegram, а данные хранятся на отдельном REST API.

## Возможности

- **Задачи.** Создание задачи с категорией, датой и временем, отметка «избранное» и «выполнено». На главной — задачи на выбранный день недели, в «Дневнике задач» — группировка по срокам (сегодня, завтра, на неделе, позже, завершённые) и фильтр по категориям.
- **Привычки.** Цель на день (сколько раз), счётчик с кнопками «+» и «−», круговой индикатор прогресса, выбор иконки при создании. Удаление — долгим нажатием на привычку.
- **Настроение и эмоции.** Трекер настроения в несколько шагов: настроение → эмоции → итог. Календарь эмоций, статистика за неделю и связь эмоций с категориями задач.

## Демо-режим

По ссылке выше опубликована демо-сборка. Она работает целиком в браузере: запросы к API перехватывает адаптер axios ([`demoApiAdapter.ts`](src/shared/api/demoApiAdapter.ts)), который отдаёт заранее подготовленные задачи, привычки, категории, настроения и эмоции. Все изменения сохраняются в `localStorage`, Telegram и бэкенд не нужны. Кнопка «Сбросить» в правом верхнем углу возвращает исходные данные.

Демо-режим включается переменной `VITE_DEMO_MODE=true` из файла `.env.demo`.

## Стек

- **React 18** + **TypeScript**, сборка — **Vite**
- **Redux Toolkit** (`createAsyncThunk`) для глобального состояния
- **MUI** (Material UI, X Charts, X Date Pickers), **Emotion** и **SCSS** для стилей
- **React Router 7** (`HashRouter`, чтобы роутинг работал на GitHub Pages)
- **axios** для API, **date-fns** и **dayjs** для дат
- **@vkruglikov/react-telegram-web-app** — интеграция с Telegram Mini Apps
- **Embla Carousel**, **Framer Motion**, **react-inlinesvg**, **react-toastify**
- **Vitest** + **Testing Library** (jsdom) для тестов, **ESLint** для линтинга

## Архитектура

Код разложен по слоям в духе Feature-Sliced Design:

```
src/
├── app/        # точка входа, провайдеры (Redux, тема, роутинг, авторизация, демо), store
├── pages/      # страницы: home, tasks, task-create, habit-create, emotions, emotions-tracker
├── widgets/    # составные блоки UI: список задач, список категорий, список эмоций
├── features/   # фичи: календарь, контейнер эмоций
├── entities/   # доменные сущности: task, habit, mood, emotion и др. (api, model, config)
├── shared/     # общие api, утилиты, хуки, базовые компоненты, конфиг
└── assets/     # иконки и шрифты
```

Импорты идут через алиасы `@app`, `@pages`, `@widgets`, `@features`, `@entities`, `@shared`, `@assets`.

## Запуск

Нужны Node.js (в CI используется 24) и Yarn 1.

```bash
yarn install
yarn dev:demo   # демо-режим, без бэкенда и Telegram
yarn dev        # обычный режим с реальным API
```

| Команда | Что делает |
| --- | --- |
| `yarn dev` / `yarn dev:demo` | dev-сервер (обычный / демо) |
| `yarn build` / `yarn build:demo` | проверка типов и production-сборка |
| `yarn preview` / `yarn preview:demo` | просмотр собранной версии |
| `yarn lint` | ESLint |
| `yarn typecheck` | проверка типов (`tsc -b`) |
| `yarn test` | тесты Vitest |

Адрес API задаётся в [`src/shared/config/backend/index.ts`](src/shared/config/backend/index.ts). Без демо-режима приложение ждёт данные авторизации от Telegram, поэтому его нужно открывать как Mini App.

## CI/CD

Workflow [`.github/workflows/ci-cd.yml`](.github/workflows/ci-cd.yml) на GitHub Actions:

1. На каждый push и pull request в `main` запускает lint, проверку типов, тесты и сборку.
2. После push в `main` собирает демо-версию (`yarn build:demo`) и публикует её на [GitHub Pages](https://jabrik-dev.github.io/mindless/).
