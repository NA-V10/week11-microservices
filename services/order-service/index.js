const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const axios = require('axios');
const { open } = require('sqlite');
const sqlite3 = require('sqlite3');

const app = express();
app.use(bodyParser.json());
app.use(cors());

let db;

async function initDb() {
    db = await open({
        filename: './orders.db',
        driver: sqlite3.Database
    });
    await db.exec(`
    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_email TEXT,
      product_id INTEGER,
      status TEXT,
      total REAL
    )
  `);
}

app.post('/orders', async (req, res) => {
    const { user_email, product_id, total } = req.body;

    const result = await db.run(
        'INSERT INTO orders (user_email, product_id, status, total) VALUES (?, ?, ?, ?)',
        [user_email, product_id, 'PENDING', total]
    );

    const order = { id: result.lastID, user_email, product_id, status: 'PENDING', total };

    // Emit Event
    await axios.post('http://localhost:3005/events', {
        type: 'ORDER_PLACED',
        data: order
    }).catch(e => console.log('Event bus down'));

    res.status(201).send(order);
});

app.get('/orders', async (req, res) => {
    const orders = await db.all('SELECT * FROM orders');
    res.send(orders);
});

app.post('/events', (req, res) => {
    console.log('[Order Service] Event Received:', req.body.type);
    res.send({});
});

initDb().then(() => {
    app.listen(3003, () => {
        console.log('Order Service listening on 3003');
    });
});
