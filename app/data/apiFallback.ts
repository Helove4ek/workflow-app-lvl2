import type { ApiRequest, ApiCustomer, ApiCategory, ApiUser } from '~/types/api'

// Локальные данные-фолбэк. Используются ТОЛЬКО когда API недоступен
// (например, на статическом хостинге GitHub Pages, где /api/* не выполняется).
// Структура и содержимое зеркалируют server/data/db.ts.
// Компоненты об этом не знают: они работают с ApiRequest/ApiCustomer/… из этого
// слоя через единый маппинг, как и при живом API.

export const fallbackCustomers: ApiCustomer[] = [
  { id: 'cust-vector', name: 'АО «Вектор»' },
  { id: 'cust-sfera', name: 'ООО «Сфера»' },
  { id: 'cust-puls', name: 'ООО «Пульс»' }
]

export const fallbackUsers: ApiUser[] = [
  { id: 'user-tolya', name: 'Толя Крылов', email: 'tolya@workflow.demo', role: 'Исполнитель', avatarColor: '#302b69' },
  { id: 'user-oleg', name: 'Олег Сорокин', email: 'oleg@workflow.demo', role: 'Исполнитель', avatarColor: '#203f57' },
  { id: 'user-operator', name: 'oxyzzery', email: '00000@mail.ru', role: 'Оператор', avatarColor: '#302b69' }
]

export const fallbackCategories: ApiCategory[] = [
  { id: 'cat-access', name: 'Доступ и учётные записи' },
  { id: 'cat-hardware', name: 'Оборудование' },
  { id: 'cat-software', name: 'Программное обеспечение' },
  { id: 'cat-network', name: 'Сеть и связь' },
  { id: 'cat-other', name: 'Другое' }
]

export const fallbackRequests: ApiRequest[] = [
  {
    id: 'r1042', number: '#1042', title: 'Не работает доступ к CRM',
    status: 'new', priority: 'high', customerId: 'cust-vector', assigneeUserId: 'user-tolya',
    categoryId: 'cat-access', createdAt: '2026-10-05T09:14:00+07:00', dueAt: '2026-10-05T13:14:00+07:00',
    description: 'После обновления не удаётся войти в CRM. При попытке входа появляется сообщение «Доступ запрещён». Проблема затрагивает отдел продаж.',
    comments: [ { id: 'c1', authorId: 'user-operator', createdAt: '2026-10-05T09:14:00+07:00', text: 'Не можем войти с рабочих компьютеров. Нужна помощь.' } ],
    timeline: [
      { id: 't1', createdAt: '2026-10-05T09:14:00+07:00', text: 'Мария создала заявку' },
      { id: 't2', createdAt: '2026-10-05T09:25:00+07:00', text: 'Оператор назначил исполнителя' },
      { id: 't3', createdAt: '2026-10-05T10:00:00+07:00', text: 'Оператор начал работу' }
    ]
  },
  {
    id: 'r1041', number: '#1041', title: 'Ошибка выгрузки отчёта',
    status: 'new', priority: 'critical', customerId: 'cust-sfera', assigneeUserId: null,
    categoryId: 'cat-software', createdAt: '2026-10-05T08:40:00+07:00', dueAt: '2026-10-05T12:00:00+07:00',
    description: 'Не выгружается отчёт за прошедший месяц, выводится ошибка формирования файла.',
    comments: [],
    timeline: [ { id: 't1', createdAt: '2026-10-05T08:40:00+07:00', text: 'Оператор создал заявку' } ]
  },
  {
    id: 'r1040', number: '#1040', title: 'Подключить нового сотрудника',
    status: 'assigned', priority: 'normal', customerId: 'cust-vector', assigneeUserId: 'user-tolya',
    categoryId: 'cat-access', createdAt: '2026-10-05T08:15:00+07:00', dueAt: '2026-10-06T10:00:00+07:00',
    description: 'Нужно создать учётную запись и выдать доступы новому сотруднику отдела продаж.',
    comments: [],
    timeline: [ { id: 't1', createdAt: '2026-10-05T08:15:00+07:00', text: 'Оператор создал заявку' } ]
  },
  {
    id: 'r1039', number: '#1039', title: 'Обновить сертификат',
    status: 'waiting', priority: 'high', customerId: 'cust-puls', assigneeUserId: 'user-tolya',
    categoryId: 'cat-network', createdAt: '2026-10-04T16:30:00+07:00', dueAt: '2026-10-05T15:00:00+07:00',
    description: 'Истекает сертификат безопасности на корпоративном сервере, требуется обновление.',
    comments: [ { id: 'c1', authorId: 'user-operator', createdAt: '2026-10-04T16:45:00+07:00', text: 'Ждём подтверждение от удостоверяющего центра.' } ],
    timeline: [ { id: 't1', createdAt: '2026-10-04T16:30:00+07:00', text: 'Оператор создал заявку' } ]
  },
  {
    id: 'r1038', number: '#1038', title: 'Настроить резервное копирование',
    status: 'in_progress', priority: 'normal', customerId: 'cust-sfera', assigneeUserId: 'user-oleg',
    categoryId: 'cat-hardware', createdAt: '2026-10-04T14:00:00+07:00', dueAt: '2026-10-05T18:00:00+07:00',
    description: 'Не выполняется автоматическое резервное копирование на сервере баз данных.',
    comments: [],
    timeline: [ { id: 't1', createdAt: '2026-10-04T14:00:00+07:00', text: 'Оператор создал заявку' } ]
  },
  {
    id: 'r1037', number: '#1037', title: 'Сбой печати документов',
    status: 'solved', priority: 'low', customerId: 'cust-puls', assigneeUserId: 'user-tolya',
    categoryId: 'cat-hardware', createdAt: '2026-10-04T11:20:00+07:00', dueAt: '2026-10-04T17:00:00+07:00',
    description: 'Принтер в бухгалтерии не печатает документы, драйвер не определяется.',
    comments: [],
    timeline: [ { id: 't1', createdAt: '2026-10-04T11:20:00+07:00', text: 'Оператор создал заявку' } ]
  },
  {
    id: 'r1036', number: '#1036', title: 'Изменить права доступа',
    status: 'new', priority: 'normal', customerId: 'cust-vector', assigneeUserId: null,
    categoryId: 'cat-access', createdAt: '2026-10-04T10:05:00+07:00', dueAt: '2026-10-05T16:00:00+07:00',
    description: 'Требуется выдать доступ к общему каталогу для сотрудника отдела закупок.',
    comments: [],
    timeline: [ { id: 't1', createdAt: '2026-10-04T10:05:00+07:00', text: 'Оператор создал заявку' } ]
  },
  {
    id: 'r1035', number: '#1035', title: 'Ошибка авторизации в кабинете',
    status: 'assigned', priority: 'high', customerId: 'cust-puls', assigneeUserId: null,
    categoryId: 'cat-software', createdAt: '2026-10-04T09:30:00+07:00', dueAt: '2026-10-05T14:00:00+07:00',
    description: 'Сотрудник не может войти в личный кабинет, ошибка авторизации.',
    comments: [],
    timeline: [ { id: 't1', createdAt: '2026-10-04T09:30:00+07:00', text: 'Оператор создал заявку' } ]
  },
  {
    id: 'r1034', number: '#1034', title: 'Подключить почтовый ящик',
    status: 'closed', priority: 'low', customerId: 'cust-sfera', assigneeUserId: 'user-tolya',
    categoryId: 'cat-software', createdAt: '2026-10-03T15:10:00+07:00', dueAt: '2026-10-04T12:00:00+07:00',
    description: 'Настроить почтовый ящик на мобильном устройстве сотрудника.',
    comments: [],
    timeline: [ { id: 't1', createdAt: '2026-10-03T15:10:00+07:00', text: 'Оператор создал заявку' } ]
  },
  {
    id: 'r1033', number: '#1033', title: 'Недоступен файловый сервер',
    status: 'in_progress', priority: 'critical', customerId: 'cust-vector', assigneeUserId: 'user-tolya',
    categoryId: 'cat-network', createdAt: '2026-10-03T13:45:00+07:00', dueAt: '2026-10-05T11:30:00+07:00',
    description: 'Нет доступа к общему файловому серверу у всего отдела разработки.',
    comments: [ { id: 'c1', authorId: 'user-operator', createdAt: '2026-10-03T14:00:00+07:00', text: 'Проверяем сетевое хранилище.' } ],
    timeline: [ { id: 't1', createdAt: '2026-10-03T13:45:00+07:00', text: 'Оператор создал заявку' } ]
  },
  {
    id: 'r1032', number: '#1032', title: 'Изменить контакты компании',
    status: 'closed', priority: 'low', customerId: 'cust-puls', assigneeUserId: 'user-oleg',
    categoryId: 'cat-other', createdAt: '2026-10-03T12:00:00+07:00', dueAt: '2026-10-04T15:00:00+07:00',
    description: 'Обновить контактные данные организации в справочнике.',
    comments: [],
    timeline: [ { id: 't1', createdAt: '2026-10-03T12:00:00+07:00', text: 'Оператор создал заявку' } ]
  },
  {
    id: 'r1031', number: '#1031', title: 'Проверить интеграцию',
    status: 'waiting', priority: 'normal', customerId: 'cust-sfera', assigneeUserId: 'user-tolya',
    categoryId: 'cat-software', createdAt: '2026-10-03T10:30:00+07:00', dueAt: '2026-10-05T17:30:00+07:00',
    description: 'Не проходит синхронизация между CRM и бухгалтерией, нужна проверка.',
    comments: [],
    timeline: [ { id: 't1', createdAt: '2026-10-03T10:30:00+07:00', text: 'Оператор создал заявку' } ]
  },
  {
    id: 'r1030', number: '#1030', title: 'Замена картриджа',
    status: 'solved', priority: 'low', customerId: 'cust-vector', assigneeUserId: 'user-oleg',
    categoryId: 'cat-hardware', createdAt: '2026-10-02T16:20:00+07:00', dueAt: '2026-10-03T18:00:00+07:00',
    description: 'Требуется замена картриджа в принтере приёмной.',
    comments: [],
    timeline: [ { id: 't1', createdAt: '2026-10-02T16:20:00+07:00', text: 'Оператор создал заявку' } ]
  },
  {
    id: 'r1029', number: '#1029', title: 'Настроить VPN-доступ',
    status: 'assigned', priority: 'high', customerId: 'cust-puls', assigneeUserId: 'user-tolya',
    categoryId: 'cat-network', createdAt: '2026-10-02T14:40:00+07:00', dueAt: '2026-10-05T16:30:00+07:00',
    description: 'Настроить защищённое подключение для удалённого сотрудника.',
    comments: [],
    timeline: [ { id: 't1', createdAt: '2026-10-02T14:40:00+07:00', text: 'Оператор создал заявку' } ]
  },
  {
    id: 'r1028', number: '#1028', title: 'Установить обновления ОС',
    status: 'new', priority: 'normal', customerId: 'cust-sfera', assigneeUserId: null,
    categoryId: 'cat-software', createdAt: '2026-10-02T09:00:00+07:00', dueAt: '2026-10-06T09:00:00+07:00',
    description: 'Провести обновление операционной системы на рабочих местах.',
    comments: [],
    timeline: [ { id: 't1', createdAt: '2026-10-02T09:00:00+07:00', text: 'Оператор создал заявку' } ]
  }
]