# OrderTracker - серверная часть

Сервер для приложения отслеживания заказов. Реализован на Node.js + Express + PostgreSQL.

## Технологии

- Node.js
- Express.js
- PostgreSQL
- pg (node-postgres)

## Установка и создание БД
- база данных создается:
CREATE TABLE businesses(
id SERIAL PRIMARY KEY,
name TEXT not null,
created_at TIMESTAMP DEFAULT NOW()
);
CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    business_id INT REFERENCES businesses(id) ON DELETE CASCADE,
    product_name TEXT NOT NULL,
    description TEXT,
    client_name TEXT NOT NULL,
    social TEXT NOT NULL,
    price NUMERIC NOT NULL,
    order_date DATE NOT NULL,
    status TEXT DEFAULT 'В работе',
    created_at TIMESTAMP DEFAULT NOW()
);

- npm install
- node index.js