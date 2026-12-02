# Cinema API (Homework 2 — PostgreSQL + TypeORM)

REST API сервісу бронювання місць у кінотеатрі на базі NestJS, PostgreSQL та TypeORM.

## Вимоги
- Node.js 20+
- Docker та Docker Compose

## Налаштування змінних оточення

Створіть файл `.env` у корені проєкту за прикладом:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5433
DB_USER=cinema_user
DB_PASSWORD=cinema_pass
DB_NAME=cinema_db