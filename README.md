# THRILL SPA

Fullstack-приложение для салона красоты: каталог услуг, мастера, отзывы и онлайн-запись.

## Стек

- Frontend: React, TypeScript, Vite, TailwindCSS
- Backend: NestJS, Prisma, PostgreSQL, Redis

## Запуск

### Backend

```bash
cd api
npm install
copy .env.example .env
npm run db:setup
npm run start:dev
```

### Frontend

В отдельном терминале:

```bash
cd client
npm install
copy .env.example .env
npm run dev
```

Frontend будет доступен по адресу `http://localhost:5173`, API и Swagger UI - по адресу `http://localhost:4000/api`.

Для запуска базы данных и Redis используется Docker Compose из каталога `api`.


## Вход администратора

После `npm run db:setup` seed создаёт администратора:

- Email: `admin@thrill.local`
- Пароль: `Admin123!`

Пароль хранится в базе в виде Argon2-хэша. Для своих локальных данных задайте
`ADMIN_EMAIL` и `ADMIN_PASSWORD` в `api/.env` **до** запуска seed. Seed
восстанавливает для этого email указанные учётные данные при каждом запуске.

Для обычного локального запуска не нужны реальные API-токены. В режиме разработки
reCAPTCHA отключена и в интерфейсе, и на API, поэтому можно войти под
администратором без ключей Google. 
Вход через Google или Яндекс требует настоящих OAuth client ID и secret.
