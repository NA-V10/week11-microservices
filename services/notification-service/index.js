const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(bodyParser.json());
app.use(cors());

const notifications = [];

app.post('/events', (req, res) => {
    const { type, data } = req.body;

    let message = '';
    switch (type) {
        case 'ORDER_PLACED':
            message = `New order placed by ${data.user_email} (Order #${data.id})`;
            break;
        case 'PRODUCT_CREATED':
            message = `New product added: ${data.name}`;
            break;
        default:
            message = `Event received: ${type}`;
    }

    console.log(`[Notification Service] ${message}`);
    notifications.push({ message, timestamp: new Date() });

    res.send({});
});

app.get('/notifications', (req, res) => {
    res.send(notifications);
});

app.listen(3004, () => {
    console.log('Notification Service listening on 3004');
});
