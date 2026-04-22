const { Client } = require('pg');
require('dotenv').config();

console.log('Testing connection to:', process.env.DATABASE_URL);

const client = new Client({
    connectionString: process.env.DATABASE_URL,
});

client.connect()
    .then(() => {
        console.log('Connected successfully!');
        return client.query('SELECT NOW()');
    })
    .then(res => {
        console.log('Time from DB:', res.rows[0]);
        return client.end();
    })
    .catch(err => {
        console.error('CONNECTION ERROR:', err);
        process.exit(1);
    });
