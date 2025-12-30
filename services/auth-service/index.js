const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const axios = require('axios');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { open } = require('sqlite');
const sqlite3 = require('sqlite3');

const app = express();
app.use(bodyParser.json());
app.use(cors());

const JWT_SECRET = 'your_jwt_secret_key';
let db;

async function initDb() {
    db = await open({
        filename: './auth.db',
        driver: sqlite3.Database
    });
    await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE,
      password TEXT
    )
  `);
}

app.post('/auth/register', async (req, res) => {
    const { email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    try {
        await db.run('INSERT INTO users (email, password) VALUES (?, ?)', [email, hashedPassword]);
        res.status(201).send({ message: 'User created' });
    } catch (err) {
        res.status(400).send({ error: 'User already exists' });
    }
});

app.post('/auth/login', async (req, res) => {
    const { email, password } = req.body;
    const user = await db.get('SELECT * FROM users WHERE email = ?', [email]);
    if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).send({ error: 'Invalid credentials' });
    }
    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '1h' });
    res.send({ token, email: user.email });
});

app.post('/events', (req, res) => {
    console.log('[Auth Service] Event Received:', req.body.type);
    res.send({});
});

initDb().then(() => {
    app.listen(3001, () => {
        console.log('Auth Service listening on 3001');
    });
});
