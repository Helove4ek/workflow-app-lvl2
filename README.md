# WorkFlow — Уровень 2 (Реальные данные и API)

Система управления заявками. **Уровень 2** переводит список и карточку заявок с
локальных mock-данных на реальный API (сервер Nitro внутри Nuxt 4): загрузка
через `useFetch`/`useAsyncData`, фильтрация/поиск/сортировка/пагинация через
query-параметры с синхронизацией с URL, debounce поиска, состояния
skeleton/empty/error и повтор запроса после временной ошибки.

Дизайн соответствует макету Figma («Уровень 2 · данные, поиск и загрузки»),
интерфейс заявок не меняется относительно Уровня 1.

## Стек

- Nuxt 4 (SSR отключён, чистый SPA, hash-mode — как в Уровне 1)
- Server (`server/api`) — реальный API на Nitro: `requests`, `users`, `customers`, `categories`
- TypeScript с типами API-моделей в `app/types/api.ts` (без `any` в ответах API)
- Единый слой преобразования данных `app/utils/apiMappers.ts`

## API-эндпоинты

| Метод | Путь | Описание |
|------|------|----------|
| GET | `/api/requests` | Список заявок с фильтрацией/сортировкой/пагинацией |
| GET | `/api/requests/:id` | Одна заявка (с комментариями и историей) |
| POST | `/api/requests` | Создание заявки |
| PATCH | `/api/requests/:id` | Назначение исполнителя (`{ "assigneeUserId": "user-id" \| null }`) |
| POST | `/api/requests/:id/comments` | Добавление комментария |
| GET | `/api/customers` | Справочник клиентов |
| GET | `/api/users` | Справочник пользователей/исполнителей |
| GET | `/api/categories` | Справочник категорий |

Параметры `GET /api/requests`: `search`, `status`, `priority`, `customer`,
`assignee`, `sort` (`newest|oldest|priority`), `page`, `perPage`.

## Архитектура

```
app/
 ├── components/
 │   ├── base/          # сбщие UI-компоненты (кнопки, бейджи, селекты, модалки)
 │   ├── requests/      # фильтры, таблица, комментарии, история
 │   ├── state/         # AppEmptyState, AppErrorState, AppSkeletonTable, AppLoader
 ├── composables/
 │   ├── useRequests.ts        # список заявок + справочники через API
 │   ├── useRequestDetail.ts   # карточка заявки по id
 │   ├── useDebounce.ts        # отложенный поиск (без запроса на каждый символ)
 │   └── useRequestUrlSync.ts  # синхронизация фильтров/страницы с URL
 ├── pages/requests/   # index.vue (список) и [id].vue (карточка)
 ├── types/api.ts      # TypeScript-модели API
 └── utils/
     ├── apiMappers.ts # ЕДИНЫЙ слой API -> UI (преобразование не дублируется)
     ├── filters.ts    # опции фильтров, не зависящие от API
     └── errors.ts     # понятные сообщения для 429 / 500 / 404 / без сети

server/
 └── api/
     ├── requests/ …   # GET список, POST создание, GET/:id, POST/:id/comments
     ├── users/
     ├── customers/
     └── categories/
```

## Что реализовано (требования Уровня 2)

- Загрузка списка и карточки через `useFetch` (список) + `$fetch`/ref (карточка),
  справочники — `useFetch` с общим контекстом маппинга.
- Поиск, фильтры (статус/приоритет/клиент/назначение), сортировка и пагинация
  передаются в query-параметры API-запроса.
- Состояние страницы синхронизировано с URL и восстанавливается по прямой ссылке
  (`/requests?status=critical&sort=priority&customer=cust-puls`).
- Debounce поиска (350 мс) — запрос уходит только после паузы ввода.
- Skeleton loading, отдельный empty state, error state с понятным сообщением и
  кнопкой «Повторить» (обрабатываются HTTP 429 и 500).
- Устойчивое отображение при отсутствии необязательных полей (нет исполнителя,
  пустые комментарии/история).

## Живой сайт

Уровень 2 опубликован на GitHub Pages:
**https://helove4ek.github.io/workflow-app-lvl2/**

### Как устроен деплой

GitHub Pages — статический хостинг, на нём не выполняется серверный код, поэтому
`/api/*` там недоступен. Чтобы приложение работало и в dev (с реальным API), и на
Pages, данные идут через единый клиентский сервис `app/services/apiClient.ts`:

- на `localhost` / dev / продакшен-сервере — запросы к настоящему `server/api/*`;
- на GitHub Pages (не-localhost) — автоматический фолбэк на локальные данные
  `app/data/apiFallback.ts`, обрабатываемые тем же слоем маппинга и фильтрации.

Компоненты и композаблы об этом не знают: они работают с теми же API-моделями
через единый маппинг, поэтому поведение (поиск/фильтры/сортировка/пагинация/URL-
sync/debounce/состояния) одинаковое в обоих режимах.

Сборка: `NUXT_APP_BASE_URL=/workflow-app-lvl2/ npm run generate`, статика из
`.output/public` пушится в ветку `gh-pages`.

## Запуск локально

```bash
npm install
npm run dev      # разработка на http://localhost:3000 (работает реальный API)
npm run build    # продакшен-сборка
```

Вход — демо: любые почта и пароль (как в Уровне 1).