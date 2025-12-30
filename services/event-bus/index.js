const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(bodyParser.json());
app.use(cors());

const events = [];

app.post('/events', (req, res) => {
  const event = req.body;

  events.push(event);

  console.log(`[Event Bus] Received & Broadcasting: ${event.type}`);

  // Broadcast to other services
  const subscribers = [
    'http://localhost:3001/events', // Auth Service (optional)
    'http://localhost:3002/events', // Product Service
    'http://localhost:3003/events', // Order Service
    'http://localhost:3004/events'  // Notification Service
  ];

  subscribers.forEach((url) => {
    axios.post(url, event).catch((err) => {
      // Silence errors if services are down - typical for local dev
      // console.log(`Failed to send event to ${url}`);
    });
  });

  res.send({ status: 'OK' });
});

app.get('/events', (req, res) => {
  res.send(events);
});

app.listen(3005, () => {
  console.log('Event Bus listening on 3005');
});
