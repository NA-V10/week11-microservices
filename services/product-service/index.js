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
        filename: './products.db',
        driver: sqlite3.Database
    });
    await db.exec(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      description TEXT,
      price REAL,
      image TEXT
    )
  `);

    // Seed initial products if empty
    const count = await db.get('SELECT COUNT(*) as count FROM products');
    if (count.count === 0) {
        await db.run('INSERT INTO products (name, description, price, image) VALUES (?, ?, ?, ?)',
            ['Modern Chair', 'Ergonomic office chair', 199.99, 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=500&q=80']);
        await db.run('INSERT INTO products (name, description, price, image) VALUES (?, ?, ?, ?)',
            ['Minimalist Lamp', 'Warm bedside lighting', 49.99, 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=500&q=80']);
    }
}

app.get('/products', async (req, res) => {
    const products = await db.all('SELECT * FROM products');
    res.send(products);
});

app.post('/products', async (req, res) => {
    const { name, description, price, image } = req.body;
    const result = await db.run('INSERT INTO products (name, description, price, image) VALUES (?, ?, ?, ?)', [name, description, price, image]);

    const product = { id: result.lastID, name, description, price, image };

    // Emit Event
    await axios.post('http://localhost:3005/events', {
        type: 'PRODUCT_CREATED',
        data: product
    }).catch(e => console.log('Event bus down'));

    res.status(201).send(product);
});

app.post('/events', (req, res) => {
    console.log('[Product Service] Event Received:', req.body.type);
    res.send({});
});

initDb().then(() => {
    app.listen(3002, () => {
        console.log('Product Service listening on 3002');
    });
});
