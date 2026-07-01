const { Client } = require('pg');

const client = new Client({
  host: 'localhost',
  port: 5432,
  database: 'ai_solutions_g',
  user: 'postgres',
  password: '1234'
});

client.connect()
  .then(() => {
    console.log('CONNECTED');
    return client.end();
  })
  .catch(err => {
    console.error('FAILED');
    console.error(err);
  });