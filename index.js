const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// подключение к БД
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'order_tracker',
  password: '12122003',
  port: 5432,
});

// тестовый маршрут
app.get('/', (req, res) => {
  res.send('API работает');
});

// получить все заказы
app.get('/orders', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM orders');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Ошибка сервера');
  }
});

// создать заказ
app.post('/orders', async (req, res) => {
  const { product_name, description, client_name, social, price, order_date, business_id } = req.body;

  try {
    const result = await pool.query(
      `INSERT INTO orders (product_name, description, client_name, social, price, order_date, business_id)
       VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
      [product_name, description, client_name, social, price, order_date, business_id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send('Ошибка сервера');
  }
});

app.listen(5000, '0.0.0.0', () => {
  console.log('Сервер запущен на порту 5000');
});

app.delete('/orders/:id', async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query('DELETE FROM orders WHERE id = $1', [id]);
    res.send('Удалено');
  } catch (err) {
    console.error(err);
    res.status(500).send('Ошибка сервера');
  }
});

app.put('/orders/:id', async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    const result = await pool.query(
      'UPDATE orders SET status = $1 WHERE id = $2 RETURNING *',
      [status, id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send('Ошибка сервера');
  }
});


// НОВОЕ ОТ ДИПСИКА

// Получить все бизнесы
app.get('/businesses', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM businesses ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).send('Ошибка сервера');
  }
});

// Создать бизнес
app.post('/businesses', async (req, res) => {
  const { name } = req.body;
  try {
    const result = await pool.query('INSERT INTO businesses (name) VALUES ($1) RETURNING *', [name]);
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).send('Ошибка сервера');
  }
});


app.delete('/businesses/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM businesses WHERE id = $1', [id]);
    res.json({ message: 'Бизнес удален' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Ошибка сервера' });
  }
});


// Получить один бизнес по ID
app.get('/businesses/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query('SELECT * FROM businesses WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Бизнес не найден' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Ошибка сервера' });
  }
});