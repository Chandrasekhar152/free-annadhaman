const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const db = require('./db');

app.use('/api/auth', require('./routes/auth'));
app.use('/api/locations', require('./routes/locations'));
app.use('/api/payments', require('./routes/payments'));

app.get('/', (req, res) => {
    res.send('Free Annadhaman API is running');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
